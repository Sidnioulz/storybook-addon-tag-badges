import type { API } from 'storybook/manager-api'
import type { API_HashEntry } from 'storybook/internal/types'

import { getEntryTags } from '../entryTags'

type Hash = Record<string, API_HashEntry>

const branch = (
  type: 'component' | 'group',
  id: string,
  tags: string[],
  children: string[],
) => ({ id, type, name: id, tags, children, depth: 0 }) as API_HashEntry

const leaf = (
  type: 'docs' | 'story',
  id: string,
  tags: string[],
  extra: Record<string, unknown> = {},
) =>
  ({
    id,
    type,
    ...(type === 'story' && { subtype: 'story' }),
    name: id,
    tags,
    depth: 1,
    ...extra,
  }) as unknown as API_HashEntry

const toHash = (entries: API_HashEntry[]): Hash =>
  Object.fromEntries(entries.map((entry) => [entry.id, entry]))

const toApi = (hash: Hash, refs: Record<string, Hash> = {}) =>
  ({
    resolveStory: (id: string, refId?: string) =>
      refId ? refs[refId]?.[id] : hash[id],
  }) as unknown as API

// A sidebar index as Storybook builds it. Storybook gives a component the
// tags that all of its stories and story tests have, whichever tags its docs
// entries have, and gives a group the tags that all of its children have.
const hash = toHash([
  branch(
    'group',
    'forms',
    ['dev', 'test', 'new'],
    ['foo', 'bar', 'forms--docs'],
  ),
  // The docs entry of `foo` removes `new`, which all of its stories have.
  branch(
    'component',
    'foo',
    ['dev', 'test', 'new'],
    ['foo--docs', 'foo--one', 'foo--two'],
  ),
  leaf('docs', 'foo--docs', ['dev', 'test', 'attached-mdx']),
  leaf('story', 'foo--one', ['dev', 'test', 'new']),
  leaf('story', 'foo--two', ['dev', 'test', 'new']),
  // All the entries of `bar` have `new`.
  branch(
    'component',
    'bar',
    ['dev', 'test', 'new'],
    ['bar--docs', 'bar--one', 'bar--two'],
  ),
  leaf('docs', 'bar--docs', ['dev', 'test', 'new', 'autodocs']),
  leaf('story', 'bar--one', ['dev', 'test', 'new'], {
    children: ['bar--one:renders', 'bar--one:submits'],
  }),
  leaf('story', 'bar--one:renders', ['dev', 'test', 'new'], {
    subtype: 'test',
  }),
  leaf('story', 'bar--one:submits', ['dev', 'test', 'new'], {
    subtype: 'test',
  }),
  leaf('story', 'bar--two', ['dev', 'test', 'new']),
  leaf('docs', 'forms--docs', ['dev', 'test', 'new', 'unattached-mdx']),
])
const api = toApi(hash)

describe('getEntryTags', () => {
  const legacyTagSuite = (flag: { legacyTagIntersection?: boolean }) => () => {
    const legacy = { api, ...flag }

    it('removes from a component a tag that one of its docs entries lacks', () => {
      expect(getEntryTags(hash.foo, legacy)).toEqual(['dev', 'test'])
    })

    it('keeps the tags that all the entries of a component have', () => {
      expect(getEntryTags(hash.bar, legacy)).toEqual(['dev', 'test', 'new'])
    })

    it('gives a group the tags that all entries below it have', () => {
      expect(getEntryTags(hash.forms, legacy)).toEqual(['dev', 'test'])
    })

    it('removes a tag that a story test lacks', () => {
      const withTests = toHash([
        branch('component', 'baz', ['dev'], ['baz--one']),
        leaf('story', 'baz--one', ['dev', 'new'], {
          children: ['baz--one:renders'],
        }),
        leaf('story', 'baz--one:renders', ['dev'], { subtype: 'test' }),
      ])

      expect(
        getEntryTags(withTests.baz, { ...legacy, api: toApi(withTests) }),
      ).toEqual(['dev'])
    })

    it('keeps the own tags of docs, story and test entries', () => {
      expect(getEntryTags(hash['foo--docs'], legacy)).toEqual([
        'dev',
        'test',
        'attached-mdx',
      ])
      expect(getEntryTags(hash['bar--one'], legacy)).toEqual([
        'dev',
        'test',
        'new',
      ])
      expect(getEntryTags(hash['bar--one:renders'], legacy)).toEqual([
        'dev',
        'test',
        'new',
      ])
    })

    it('counts the entries that sidebar filters hide', () => {
      const unfiltered = toHash([
        branch('component', 'baz', ['dev'], ['baz--one', 'baz--old']),
        leaf('story', 'baz--one', ['dev', 'new']),
        leaf('story', 'baz--old', ['dev']),
      ])
      // A sidebar row only lists the entries that pass the sidebar filters,
      // and Storybook computes its tags from these entries alone.
      const filteredRow = branch(
        'component',
        'baz',
        ['dev', 'new'],
        ['baz--one'],
      )

      expect(
        getEntryTags(filteredRow, { ...legacy, api: toApi(unfiltered) }),
      ).toEqual(['dev'])
    })

    it('uses the children a row lists when the manager API does not know the row', () => {
      const row = branch(
        'component',
        'unknown',
        ['dev', 'test', 'new'],
        ['foo--docs', 'foo--one'],
      )

      expect(getEntryTags(row, legacy)).toEqual(['dev', 'test'])
    })

    it('reads the entries of a composed Storybook from its ref', () => {
      const composed = toHash([
        branch(
          'component',
          'foo',
          ['dev', 'composed'],
          ['foo--docs', 'foo--one'],
        ),
        leaf('docs', 'foo--docs', ['dev', 'attached-mdx']),
        leaf('story', 'foo--one', ['dev', 'composed']),
      ])
      const row = { ...composed.foo, refId: 'design-system' } as API_HashEntry

      expect(
        getEntryTags(row, {
          ...legacy,
          api: toApi(hash, { 'design-system': composed }),
        }),
      ).toEqual(['dev'])
    })

    it('returns the same list for an entry on every call', () => {
      // Callers memoise the badges of an entry by its list of tags.
      expect(getEntryTags(hash.forms, legacy)).toBe(
        getEntryTags(hash.forms, legacy),
      )
    })

    it('follows the entries of a sidebar index that Storybook rebuilt', () => {
      const build = (docsTags: string[]) =>
        toHash([
          branch('component', 'baz', ['dev', 'new'], ['baz--docs', 'baz--one']),
          leaf('docs', 'baz--docs', docsTags),
          leaf('story', 'baz--one', ['dev', 'new']),
        ])
      const before = build(['dev', 'attached-mdx'])
      const after = build(['dev', 'new', 'attached-mdx'])

      expect(
        getEntryTags(before.baz, { ...legacy, api: toApi(before) }),
      ).toEqual(['dev'])
      expect(getEntryTags(after.baz, { ...legacy, api: toApi(after) })).toEqual(
        ['dev', 'new'],
      )
    })

    it('has no tags when no entry below it can be found', () => {
      const orphans = toHash([branch('group', 'empty', [], ['missing'])])

      expect(
        getEntryTags(orphans.empty, { ...legacy, api: toApi(orphans) }),
      ).toEqual([])
    })

    it('returns the tags Storybook gives an entry without the manager API', () => {
      expect(getEntryTags(hash.foo, flag)).toEqual(['dev', 'test', 'new'])
    })
  }

  describe('without legacyTagIntersection', () => {
    it('returns the tags Storybook gives an entry', () => {
      const options = { api, legacyTagIntersection: false }

      expect(getEntryTags(hash.foo, options)).toEqual(['dev', 'test', 'new'])
      expect(getEntryTags(hash.forms, options)).toEqual(['dev', 'test', 'new'])
    })
  })

  describe(
    'with legacyTagIntersection',
    legacyTagSuite({ legacyTagIntersection: true }),
  )

  describe('by default', legacyTagSuite({}))
})
