/**
 * Vehicle validation utilities for TrekCheck
 * Validates car and trailer combinations based on Dutch driving license regulations
 */

/**
 * Determines the sidecode (format type) of a Dutch license plate
 * Based on the official RDW sidecode system (14 different formats)
 * @param {string} plate - Clean license plate string (no dashes, uppercase)
 * @returns {string} Sidecode number (1-14) or empty string if invalid
 */
function getSidecode(plate) {
  if (!plate || plate.length !== 6) return '';
  
  // Dutch license plate sidecode patterns (1-14)
  const sidecodes = [
    /^[A-Z]{2}[0-9]{2}[0-9]{2}$/, // 1: XX-99-99
    /^[0-9]{2}[0-9]{2}[A-Z]{2}$/, // 2: 99-99-XX
    /^[0-9]{2}[A-Z]{2}[0-9]{2}$/, // 3: 99-XX-99
    /^[A-Z]{2}[0-9]{2}[A-Z]{2}$/, // 4: XX-99-XX
    /^[A-Z]{2}[A-Z]{2}[0-9]{2}$/, // 5: XX-XX-99
    /^[0-9]{2}[A-Z]{2}[A-Z]{2}$/, // 6: 99-XX-XX
    /^[0-9]{2}[A-Z]{3}[0-9]{1}$/, // 7: 99-XXX-9
    /^[0-9]{1}[A-Z]{3}[0-9]{2}$/, // 8: 9-XXX-99
    /^[A-Z]{2}[0-9]{3}[A-Z]{1}$/, // 9: XX-999-X
    /^[A-Z]{1}[0-9]{3}[A-Z]{2}$/, // 10: X-999-XX
    /^[A-Z]{3}[0-9]{2}[A-Z]{1}$/, // 11: XXX-99-X
    /^[A-Z]{1}[0-9]{2}[A-Z]{3}$/, // 12: X-99-XXX
    /^[0-9]{1}[A-Z]{2}[0-9]{3}$/, // 13: 9-XX-999
    /^[0-9]{3}[A-Z]{2}[0-9]{1}$/, // 14: 999-XX-9
  ];

  // Check diplomatic plates
  if (/^CD[ABFJNST][0-9]{1,3}$/.test(plate)) {
    return 'CD';
  }

  // Find matching sidecode
  for (let i = 0; i < sidecodes.length; i++) {
    if (sidecodes[i].test(plate)) {
      return (i + 1).toString();
    }
  }

  return '';
}

/**
 * Formats a Dutch license plate by adding dashes in the correct positions
 * Based on the official RDW sidecode system with 14 different formats
 * @param {string} plate - Raw license plate string
 * @returns {string} Formatted license plate with proper dash placement
 */
export function formatLicensePlate(plate) {
  if (!plate || typeof plate !== 'string') {
    return '';
  }

  // Remove existing dashes and spaces, convert to uppercase
  const cleanPlate = plate.replace(/[-\s]/g, '').toUpperCase();
  
  // Handle diplomatic plates and special cases
  if (cleanPlate.length < 6 || cleanPlate.length > 6) {
    return cleanPlate; // Return as-is if not standard length
  }

  const sidecode = getSidecode(cleanPlate);
  
  // Format based on sidecode
  switch (sidecode) {
    case '1': case '2': case '3': case '4': case '5': case '6':
      // XX-XX-XX format (6 chars, 2-2-2 split)
      return cleanPlate.substring(0, 2) + '-' + 
             cleanPlate.substring(2, 4) + '-' + 
             cleanPlate.substring(4, 6);
    
    case '7': case '9':
      // XX-XXX-X format (6 chars, 2-3-1 split)
      return cleanPlate.substring(0, 2) + '-' + 
             cleanPlate.substring(2, 5) + '-' + 
             cleanPlate.substring(5, 6);
    
    case '8': case '10':
      // X-XXX-XX format (6 chars, 1-3-2 split)
      return cleanPlate.substring(0, 1) + '-' + 
             cleanPlate.substring(1, 4) + '-' + 
             cleanPlate.substring(4, 6);
    
    case '11':
      // XXX-XX-X format (6 chars, 3-2-1 split)
      return cleanPlate.substring(0, 3) + '-' + 
             cleanPlate.substring(3, 5) + '-' + 
             cleanPlate.substring(5, 6);
    
    case '12':
      // X-XX-XXX format (6 chars, 1-2-3 split)
      return cleanPlate.substring(0, 1) + '-' + 
             cleanPlate.substring(1, 3) + '-' + 
             cleanPlate.substring(3, 6);
    
    case '13':
      // 9-XX-999 format (6 chars, 1-2-3 split)
      return cleanPlate.substring(0, 1) + '-' + 
             cleanPlate.substring(1, 3) + '-' + 
             cleanPlate.substring(3, 6);
    
    case '14':
      // 999-XX-9 format (6 chars, 3-2-1 split)
      return cleanPlate.substring(0, 3) + '-' + 
             cleanPlate.substring(3, 5) + '-' + 
             cleanPlate.substring(5, 6);
    
    case 'CD':
      // Diplomatic plates - no formatting needed
      return cleanPlate;
    
    default:
      // Unknown format - return as-is
      return cleanPlate;
  }
}

/**
 * Validates if a vehicle combination is allowed based on various criteria
 * @param {Object} carData - Car data from RDW API
 * @param {Object} caravanData - Caravan/trailer data from RDW API
 * @param {Object} licenseInfo - License information with maxCombinationWeight
 * @returns {Object} Validation result with success/error messages
 */
export function validateVehicleCombination(carData, caravanData, licenseInfo) {
  const validationErrors = [];
  const validationSuccess = [];

  if (!carData || !caravanData || !licenseInfo) {
    return {
      isValid: false,
      errors: ['Ontbrekende voertuig- of rijbewijsgegevens'],
      success: [],
      totalWeight: 0,
      allowedWeight: 0
    };
  }

  const carWeight = parseInt(carData.toegestane_maximum_massa_voertuig) || 0;
  const caravanWeight = parseInt(caravanData.toegestane_maximum_massa_voertuig) || 0;
  const carUnbrakedTowing = parseInt(carData.maximum_massa_trekken_ongeremd || 0);
  const carBrakedTowing = parseInt(carData.maximum_trekken_massa_geremd || 0);
  
  const totalWeight = carWeight + caravanWeight;
  const allowedWeight = licenseInfo.maxCombinationWeight;

  // Validation 1: Check license weight limit
  if (totalWeight <= allowedWeight) {
    validationSuccess.push(`✅ Totaalgewicht (${totalWeight}kg) is toegestaan voor rijbewijs ${licenseInfo.type}`);
  } else {
    validationErrors.push(`❌ Totaalgewicht (${totalWeight}kg) overschrijdt de limiet voor rijbewijs ${licenseInfo.type} (${allowedWeight}kg)`);
  }

  // Validation 2: Check if car can pull the trailer
  // Use the higher towing capacity (braked) if available, otherwise unbraked
  const maxTowingCapacity = carBrakedTowing > 0 ? carBrakedTowing : carUnbrakedTowing;
  const towingType = carBrakedTowing > 0 ? 'geremd' : 'ongeremd';
  
  if (maxTowingCapacity > 0) {
    if (caravanWeight <= maxTowingCapacity) {
      validationSuccess.push(`✅ Auto kan aanhangwagen trekken (${caravanWeight}kg ≤ ${maxTowingCapacity}kg ${towingType})`);
    } else {
      validationErrors.push(`❌ Aanhangwagen te zwaar voor auto (${caravanWeight}kg > ${maxTowingCapacity}kg ${towingType})`);
    }
  } else {
    validationErrors.push(`❌ Geen trekgewicht gegevens beschikbaar voor de auto`);
  }

  return {
    isValid: validationErrors.length === 0,
    errors: validationErrors,
    success: validationSuccess,
    totalWeight,
    allowedWeight,
    carInfo: {
      handelsbenaming: carData.handelsbenaming || 'Onbekend',
      kenteken: carData.kenteken || 'Onbekend',
      gewicht: carWeight
    },
    trailerInfo: {
      handelsbenaming: caravanData.handelsbenaming || 'Onbekend', 
      kenteken: caravanData.kenteken || 'Onbekend',
      gewicht: caravanWeight
    }
  };
}




