// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { wikipediaTitleMatchesPerson } from '~/server/utils/wikipediaPortrait'

describe('wikipediaTitleMatchesPerson', () => {
  it('accepts a page whose title contains the surname as its own word', () => {
    expect(wikipediaTitleMatchesPerson('Mihai Eminescu', 'Mihai Eminescu')).toBe(true)
    expect(wikipediaTitleMatchesPerson('Octavian Goga', 'Octavian Goga')).toBe(true)
    expect(wikipediaTitleMatchesPerson('George Filip', 'George Filip')).toBe(true)
  })

  it('rejects near-homonyms that do not contain the surname', () => {
    expect(wikipediaTitleMatchesPerson('Georg Philipp Telemann', 'George Filip')).toBe(false)
    expect(wikipediaTitleMatchesPerson('George Philip (cartographer)', 'George Filip')).toBe(false)
    expect(wikipediaTitleMatchesPerson('George Filipescu', 'George Filip')).toBe(false)
    expect(wikipediaTitleMatchesPerson('George Filep', 'George Filip')).toBe(false)
  })

  it('matches surnames with diacritics folded', () => {
    expect(wikipediaTitleMatchesPerson('Lucian Blaga', 'Lucian Blaga')).toBe(true)
    expect(wikipediaTitleMatchesPerson('Ștefan Octavian Iosif', 'Ștefan Octavian Iosif')).toBe(true)
  })
})
