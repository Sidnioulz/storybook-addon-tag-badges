import type { API } from 'storybook/manager-api'
import type { API_HashEntry } from 'storybook/internal/types'

import { renderAriaLabel } from '../renderAriaLabel'
import type { TagBadgeParameters } from '../types/TagBadgeParameters'

const parameters: TagBadgeParameters = [
  {
    tags: 'deprecated',
    badge: { text: 'Deprecated', shortText: 'Dep' },
    display: { sidebar: true },
  },
  {
    tags: { prefix: 'version' },
    badge: ({ getTagSuffix, tag }) => ({ text: `v${getTagSuffix(tag)}` }),
    display: { sidebar: true },
  },
  {
    tags: 'flaky',
    badge: { text: 'Flaky' },
    display: { sidebar: [{ type: 'test', skipInherited: true }] },
  },
  {
    tags: 'inherited',
    badge: { text: 'Inherited' },
    display: {
      sidebar: [
        { type: 'component', skipInherited: false },
        { type: 'story', skipInherited: true },
      ],
    },
  },
]

const config: Record<string, unknown> = { tagBadges: parameters }

vi.mock('storybook/manager-api', () => ({
  addons: { getConfig: () => config },
}))

const entry = (tags: string[], extra: Record<string, unknown> = {}) =>
  ({
    id: 'example-button--primary',
    type: 'story',
    subtype: 'story',
    name: 'Primary',
    title: 'Example/Button',
    importPath: './Button.stories.tsx',
    tags,
    depth: 2,
    parent: 'example-button',
    prepared: false,
    ...extra,
  }) as unknown as API_HashEntry

const api = {
  resolveStory: (id: string) => {
    if (id === 'example-button') {
      return {
        id,
        type: 'component',
        tags: ['inherited'],
        depth: 1,
        children: ['example-button--primary'],
      }
    }
    if (id === 'example-button--primary') {
      return entry(['inherited'])
    }
    return undefined
  },
} as unknown as API

const sidebar = { isMobile: false, location: 'sidebar' } as const

describe('renderAriaLabel', () => {
  it('appends the full text of the badge shown in the sidebar', () => {
    expect(renderAriaLabel(entry(['deprecated']), api, sidebar)).toBe(
      'Primary. Deprecated',
    )
  })

  it('only names the highest-priority badge, like the sidebar', () => {
    expect(
      renderAriaLabel(entry(['version:2.0.0', 'deprecated']), api, sidebar),
    ).toBe('Primary. Deprecated')
  })

  it('names badges computed by a badge function', () => {
    expect(renderAriaLabel(entry(['version:2.0.0']), api, sidebar)).toBe(
      'Primary. v2.0.0',
    )
  })

  it('names the badges of story tests', () => {
    const test = entry(['flaky'], { subtype: 'test', name: 'Renders' })

    expect(renderAriaLabel(test, api, sidebar)).toBe('Renders. Flaky')
    expect(renderAriaLabel(entry(['flaky']), api, sidebar)).toBe('Primary')
  })

  it('returns the name alone when no badge matches', () => {
    expect(renderAriaLabel(entry(['other']), api, sidebar)).toBe('Primary')
  })

  it('skips badges inherited from a parent that shows them', () => {
    expect(renderAriaLabel(entry(['inherited']), api, sidebar)).toBe('Primary')
  })

  it('returns the name alone in the mobile bottom bar, which shows no badge', () => {
    expect(
      renderAriaLabel(entry(['deprecated']), api, {
        isMobile: true,
        location: 'bottom-bar',
      }),
    ).toBe('Primary')
  })

  it('returns the name alone for root entries', () => {
    const root = {
      id: 'example',
      type: 'root',
      name: 'Example',
      tags: ['deprecated'],
      depth: 0,
      children: [],
    } as unknown as API_HashEntry

    expect(renderAriaLabel(root, api, sidebar)).toBe('Example')
  })

  describe('legacyTagIntersection', () => {
    // A component whose stories all have `inherited`, and whose docs entry
    // removes it. Storybook gives a component the tags that all of its
    // stories have, whichever tags its docs entries have.
    const card = {
      id: 'example-card',
      type: 'component',
      name: 'Card',
      tags: ['inherited'],
      depth: 1,
      children: ['example-card--docs', 'example-card--plain'],
    } as unknown as API_HashEntry
    const docs = {
      id: 'example-card--docs',
      type: 'docs',
      name: 'Docs',
      title: 'Example/Card',
      importPath: './Card.mdx',
      tags: ['attached-mdx'],
      depth: 2,
      parent: 'example-card',
      prepared: false,
    } as unknown as API_HashEntry
    const plain = entry(['inherited'], {
      id: 'example-card--plain',
      name: 'Plain',
      parent: 'example-card',
    })
    const hash: Record<string, API_HashEntry> = {
      [card.id]: card,
      [docs.id]: docs,
      [plain.id]: plain,
    }
    const cardApi = {
      resolveStory: (id: string) => hash[id],
    } as unknown as API

    afterEach(() => {
      delete config.tagBadgesOptions
    })

    it('names the badges of the tags Storybook gives a component when off', () => {
      config.tagBadgesOptions = { legacyTagIntersection: false }

      expect(renderAriaLabel(card, cardApi, sidebar)).toBe('Card. Inherited')
      expect(renderAriaLabel(plain, cardApi, sidebar)).toBe('Plain')
    })

    it('leaves a badge to the stories of a component when its docs entry lacks the tag', () => {
      config.tagBadgesOptions = { legacyTagIntersection: true }

      expect(renderAriaLabel(card, cardApi, sidebar)).toBe('Card')
      expect(renderAriaLabel(docs, cardApi, sidebar)).toBe('Docs')
      expect(renderAriaLabel(plain, cardApi, sidebar)).toBe('Plain. Inherited')
    })

    it('leaves a badge to the stories of a component by default', () => {
      expect(renderAriaLabel(card, cardApi, sidebar)).toBe('Card')
      expect(renderAriaLabel(docs, cardApi, sidebar)).toBe('Docs')
      expect(renderAriaLabel(plain, cardApi, sidebar)).toBe('Plain. Inherited')
    })
  })
})
