import { describe, it, expect } from 'vitest'
import { TRAILER_KINDS, randomTrailerKind, trailerKindFor } from '../lib/trailer-kinds.js'

describe('trailer-kinds', () => {
  describe('trailerKindFor', () => {
    it.each([
      ['caravan', 'caravan'],
      ['kampeerwagen', 'caravan'],
      ['voor vervoer boten', 'boat'],
      ['veewagen', 'horse'],
      ['open wagen', 'open'],
      ['open laadvloer', 'open'],
      ['neerklapbare zijschotten', 'open'],
      ['achterwaartse kipper', 'open'],
      ['voor vervoer voertuigen', 'open'],
      ['gesloten opbouw', 'closed'],
      ['huifopbouw', 'closed'],
    ])('maps RDW inrichting "%s" to %s', (inrichting, kind) => {
      expect(trailerKindFor(inrichting)).toBe(kind)
    })

    it('ignores case', () => {
      expect(trailerKindFor('Voor Vervoer Boten')).toBe('boat')
    })

    it('falls back to a closed trailer when the inrichting is missing', () => {
      expect(trailerKindFor(undefined)).toBe('closed')
      expect(trailerKindFor('')).toBe('closed')
    })
  })

  describe('randomTrailerKind', () => {
    it('can return every kind', () => {
      const kinds = TRAILER_KINDS.map((_, i) => randomTrailerKind(() => (i + 0.5) / TRAILER_KINDS.length))
      expect(kinds).toEqual(TRAILER_KINDS)
    })

    it('stays in range at the edges', () => {
      expect(randomTrailerKind(() => 0)).toBe(TRAILER_KINDS[0])
      expect(randomTrailerKind(() => 0.9999999)).toBe(TRAILER_KINDS.at(-1))
    })
  })
})
