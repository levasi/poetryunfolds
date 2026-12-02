export interface PoemNavigationNeighbor {
  slug:  string
  title: string
}

/** Per-poem carousel JSON from `Poem.carouselFontSettings` (see `utils/poemCarouselFontSettings.ts`). */
export interface PoemCarouselFontSettings {
  theme?: string
  carouselFontKey: string
  carouselFontFamily?: string
  linesPerSlide: number
  bodyFontSizeScale: number
  bodyLineHeight: number
  keywordInput?: string
}

export interface Poem {
  id:          string
  title:       string
  slug:        string
  content:     string
  /** Instagram carousel generator typography; null/absent means use site defaults. */
  carouselFontSettings?: PoemCarouselFontSettings | null
  excerpt:     string | null
  authorId:    string
  language:    string
  source:      string
  sourceUrl:   string | null
  readingTime: number | null
  writtenYear: number | null
  writtenPeriod: string | null
  featured:    boolean
  publishedAt: string
  createdAt:   string
  /** Set when a registered user submitted the poem; used for edit permissions. */
  submittedByUserId?: string | null
  author:      {
    id: string
    name: string
    slug: string
    imageUrl?: string | null
    nationality?: string | null
    birthYear?: number | null
    deathYear?: number | null
  }
  poemTags:    Array<{ tag: { id: string; name: string; slug: string; category: string; color: string | null } }>
  navigation?: {
    newer: PoemNavigationNeighbor | null
    older: PoemNavigationNeighbor | null
  }
}

/** Random poem; pass `authorSlug` to restrict to that author. */
export async function fetchRandomPoem(authorSlug?: string): Promise<Poem> {
  const params = authorSlug ? { author: authorSlug } : {}
  return $fetch<Poem>('/api/poems/random', { params })
}
