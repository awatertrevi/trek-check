import { describe, it, expect } from 'vitest'
import { 
  validateVehicleCombination,
  formatLicensePlate
} from '../lib/vehicle-validation.js'

describe('vehicle-validation', () => {
  // Mock data for testing
  const mockCarData = {
    toegestane_maximum_massa_voertuig: '1500',
    maximum_massa_trekken_ongeremd: '700',
    maximum_trekken_massa_geremd: '1500',
    handelsbenaming: 'CADDY',
    kenteken: 'AB123C'
  }

  const mockCarDataNoTowing = {
    toegestane_maximum_massa_voertuig: '1200',
    maximum_massa_trekken_ongeremd: '',
    maximum_trekken_massa_geremd: ''
  }

  const mockTrailerWithBrakes = {
    toegestane_maximum_massa_voertuig: '1200',
    handelsbenaming: 'HOBBY',
    kenteken: 'XY456Z'
  }

  const mockTrailerWithoutBrakes = {
    toegestane_maximum_massa_voertuig: '600',
    handelsbenaming: 'KNAUS',
    kenteken: 'QW789E'
  }

  const mockHeavyTrailerWithoutBrakes = {
    toegestane_maximum_massa_voertuig: '1000',
  }

  const mockLicenseB = {
    type: 'B',
    maxCombinationWeight: 3500
  }

  const mockLicenseBE = {
    type: 'BE',
    maxCombinationWeight: 7000
  }



  describe('validateVehicleCombination', () => {
    it('should validate a valid combination with license B', () => {
      const result = validateVehicleCombination(
        mockCarData, 
        mockTrailerWithoutBrakes, 
        mockLicenseB
      )
      
      expect(result.isValid).toBe(true)
      expect(result.totalWeight).toBe(2100) // 1500 + 600
      expect(result.allowedWeight).toBe(3500)
      expect(result.errors).toHaveLength(0)
      expect(result.success).toHaveLength(2) // License weight + towing capacity
      expect(result.carInfo).toEqual({
        handelsbenaming: 'CADDY',
        kenteken: 'AB123C',
        gewicht: 1500
      })
      expect(result.trailerInfo).toEqual({
        handelsbenaming: 'KNAUS',
        kenteken: 'QW789E',
        gewicht: 600
      })
    })

    it('should validate a valid combination with license BE', () => {
      const result = validateVehicleCombination(
        mockCarData, 
        mockTrailerWithBrakes, 
        mockLicenseBE
      )
      
      expect(result.isValid).toBe(true)
      expect(result.totalWeight).toBe(2700) // 1500 + 1200
      expect(result.allowedWeight).toBe(7000)
      expect(result.errors).toHaveLength(0)
      expect(result.success).toHaveLength(2) // License weight + towing capacity
    })

    it('should fail when total weight exceeds license limit', () => {
      const heavyCar = { ...mockCarData, toegestane_maximum_massa_voertuig: '3000' }
      const heavyTrailer = { ...mockTrailerWithBrakes, toegestane_maximum_massa_voertuig: '1000' }
      
      const result = validateVehicleCombination(heavyCar, heavyTrailer, mockLicenseB)
      
      expect(result.isValid).toBe(false)
      expect(result.totalWeight).toBe(4000)
      expect(result.errors).toContain('❌ Totaalgewicht (4000kg) overschrijdt de limiet voor rijbewijs B (3500kg)')
    })

    it('should validate heavy trailer correctly', () => {
      const result = validateVehicleCombination(
        mockCarData, 
        mockHeavyTrailerWithoutBrakes, 
        mockLicenseB
      )
      
      expect(result.isValid).toBe(true)
      expect(result.success).toContain('✅ Auto kan aanhangwagen trekken (1000kg ≤ 1500kg geremd)')
    })

    it('should fail when car cannot tow the trailer', () => {
      const weakCar = { 
        ...mockCarData, 
        maximum_massa_trekken_ongeremd: '400',
        maximum_trekken_massa_geremd: '800'
      }
      
      const result = validateVehicleCombination(
        weakCar, 
        mockTrailerWithBrakes, 
        mockLicenseB
      )
      
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('❌ Aanhangwagen te zwaar voor auto (1200kg > 800kg geremd)')
    })

    it('should handle missing data gracefully', () => {
      const result = validateVehicleCombination(null, mockTrailerWithBrakes, mockLicenseB)
      
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Ontbrekende voertuig- of rijbewijsgegevens')
    })

    it('should handle missing towing capacity data', () => {
      const result = validateVehicleCombination(
        mockCarDataNoTowing, 
        mockTrailerWithBrakes, 
        mockLicenseB
      )
      
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('❌ Geen trekgewicht gegevens beschikbaar voor de auto')
    })

    it('should handle edge case: exactly 750kg trailer', () => {
      const trailer750kg = {
        toegestane_maximum_massa_voertuig: '750'
      }
      
      const result = validateVehicleCombination(
        mockCarData, 
        trailer750kg, 
        mockLicenseB
      )
      
      expect(result.isValid).toBe(true)
      expect(result.success).toContain('✅ Auto kan aanhangwagen trekken (750kg ≤ 1500kg geremd)')
    })

    it('should validate multiple failure scenarios', () => {
      const heavyCar = { ...mockCarData, toegestane_maximum_massa_voertuig: '3200' }
      const heavyTrailer = {
        toegestane_maximum_massa_voertuig: '1000'
      }
      
      const result = validateVehicleCombination(heavyCar, heavyTrailer, mockLicenseB)
      
      expect(result.isValid).toBe(false)
      expect(result.errors).toHaveLength(1) // Only weight limit 
      expect(result.totalWeight).toBe(4200)
      expect(result.errors).toContain('❌ Totaalgewicht (4200kg) overschrijdt de limiet voor rijbewijs B (3500kg)')
      expect(result.success).toContain('✅ Auto kan aanhangwagen trekken (1000kg ≤ 1500kg geremd)')
    })
  })

  describe('formatLicensePlate', () => {
    it('should format JBB85N correctly based on sidecode', () => {
      // JBB85N would be sidecode 11 (XXX-99-X)
      expect(formatLicensePlate('JBB85N')).toBe('JBB-85-N')
    })

    it('should format plates with mixed case to uppercase', () => {
      expect(formatLicensePlate('jbb85n')).toBe('JBB-85-N')
      expect(formatLicensePlate('ab12cd')).toBe('AB-12-CD')
    })

    it('should handle plates that already have dashes', () => {
      expect(formatLicensePlate('JBB-85-N')).toBe('JBB-85-N')
      expect(formatLicensePlate('AB-12-CD')).toBe('AB-12-CD')
    })

    it('should handle plates with spaces', () => {
      expect(formatLicensePlate('JBB 85 N')).toBe('JBB-85-N')
      expect(formatLicensePlate('AB 12 CD')).toBe('AB-12-CD')
    })

    it('should handle all 14 Dutch license plate sidecodes correctly', () => {
      // Sidecode 1: XX-99-99
      expect(formatLicensePlate('AB1234')).toBe('AB-12-34')
      
      // Sidecode 2: 99-99-XX  
      expect(formatLicensePlate('1234AB')).toBe('12-34-AB')
      
      // Sidecode 3: 99-XX-99
      expect(formatLicensePlate('12AB34')).toBe('12-AB-34')
      
      // Sidecode 4: XX-99-XX
      expect(formatLicensePlate('AB12CD')).toBe('AB-12-CD')
      
      // Sidecode 5: XX-XX-99
      expect(formatLicensePlate('ABCD12')).toBe('AB-CD-12')
      
      // Sidecode 6: 99-XX-XX
      expect(formatLicensePlate('12ABCD')).toBe('12-AB-CD')
      
      // Sidecode 7: 99-XXX-9
      expect(formatLicensePlate('12ABC3')).toBe('12-ABC-3')
      
      // Sidecode 8: 9-XXX-99
      expect(formatLicensePlate('1ABC23')).toBe('1-ABC-23')
      
      // Sidecode 9: XX-999-X
      expect(formatLicensePlate('AB123C')).toBe('AB-123-C')
      
      // Sidecode 10: X-999-XX
      expect(formatLicensePlate('A123BC')).toBe('A-123-BC')
      
      // Sidecode 11: XXX-99-X
      expect(formatLicensePlate('ABC12D')).toBe('ABC-12-D')
      
      // Sidecode 12: X-99-XXX
      expect(formatLicensePlate('A12BCD')).toBe('A-12-BCD')
      
      // Sidecode 13: 9-XX-999
      expect(formatLicensePlate('1AB234')).toBe('1-AB-234')
      
      // Sidecode 14: 999-XX-9
      expect(formatLicensePlate('123AB4')).toBe('123-AB-4')
    })

    it('should handle diplomatic plates', () => {
      expect(formatLicensePlate('CDB1')).toBe('CDB1')
      expect(formatLicensePlate('CDJ45')).toBe('CDJ45')
      expect(formatLicensePlate('CDA123')).toBe('CDA123')
    })

    it('should handle edge cases', () => {
      // Empty or null input
      expect(formatLicensePlate('')).toBe('')
      expect(formatLicensePlate(null)).toBe('')
      expect(formatLicensePlate(undefined)).toBe('')
      
      // Non-string input
      expect(formatLicensePlate(123456)).toBe('')
      
      // Wrong length plates
      expect(formatLicensePlate('AB')).toBe('AB')
      expect(formatLicensePlate('ABCDEFG')).toBe('ABCDEFG')
      expect(formatLicensePlate('12345')).toBe('12345')
    })

    it('should preserve special characters for non-standard plates', () => {
      expect(formatLicensePlate('123')).toBe('123')
      expect(formatLicensePlate('TOOLONG123')).toBe('TOOLONG123')
    })

    it('should handle unknown formats gracefully', () => {
      // Invalid patterns that don't match any sidecode
      expect(formatLicensePlate('ABCD12')).toBe('AB-CD-12') // This actually matches sidecode 5
      expect(formatLicensePlate('A1B2C3')).toBe('A1B2C3') // Invalid pattern
    })

    it('should match real-world examples from the app placeholders', () => {
      // From the app.vue placeholders
      expect(formatLicensePlate('AB123C')).toBe('AB-123-C') // Sidecode 9
      expect(formatLicensePlate('XY456Z')).toBe('XY-456-Z') // Sidecode 9
    })

    it('should handle the specific user example Z611BS', () => {
      // User provided example: Z611BS should become Z-611-BS
      expect(formatLicensePlate('Z611BS')).toBe('Z-611-BS') // Sidecode 10: X-999-XX
    })
  })
})
