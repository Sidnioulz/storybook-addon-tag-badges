import React from 'react'
import { render, screen } from '@testing-library/react'
import type { API_HashEntry } from 'storybook/internal/types'
import { ThemeProvider, convert, themes } from 'storybook/theming/emotion'

import { Sidebar } from '../Sidebar'

const manager = vi.hoisted(() => ({
  config: {} as Record<string, unknown>,
  hash: {} as Record<string, unknown>,
}))

vi.mock('storybook/manager-api', () => ({
  addons: { getConfig: () => manager.config },
  useStorybookApi: () => ({
    resolveStory: (id: string) => manager.hash[id],
  }),
}))

// A component whose stories all have `new`, and whose docs entry removes it.
// Storybook gives a component the tags that all of its stories have,
// whichever tags its docs entries have, so it gives this one `new`.
const foo = {
  id: 'foo',
  type: 'component',
  name: 'Foo',
  tags: ['dev', 'test', 'new'],
  depth: 0,
  children: ['foo--docs', 'foo--one'],
} as unknown as API_HashEntry
const docs = {
  id: 'foo--docs',
  type: 'docs',
  name: 'Docs',
  tags: ['dev', 'test', 'attached-mdx'],
  depth: 1,
  parent: 'foo',
} as unknown as API_HashEntry
const one = {
  id: 'foo--one',
  type: 'story',
  subtype: 'story',
  name: 'One',
  tags: ['dev', 'test', 'new'],
  depth: 1,
  parent: 'foo',
} as unknown as API_HashEntry

const renderRows = () =>
  render(
    <ThemeProvider theme={convert(themes.light)}>
      {[foo, docs, one].map((item) => (
        <div data-testid={item.id} key={item.id}>
          <Sidebar item={item}>{item.name}</Sidebar>
        </div>
      ))}
    </ThemeProvider>,
  )

const rowText = (id: string) => screen.getByTestId(id).textContent

describe('Sidebar', () => {
  beforeEach(() => {
    manager.config = {}
    manager.hash = { foo, 'foo--docs': docs, 'foo--one': one }
  })

  it('shows the badges of the tags Storybook gives a component, without legacyTagIntersection', () => {
    manager.config = { tagBadgesOptions: { legacyTagIntersection: false } }

    renderRows()

    expect(rowText('foo')).toBe('FooNew')
    expect(rowText('foo--docs')).toBe('Docs')
    expect(rowText('foo--one')).toBe('One')
  })

  it('leaves a badge to the stories of a component when its docs entry lacks the tag, with legacyTagIntersection', () => {
    manager.config = { tagBadgesOptions: { legacyTagIntersection: true } }

    renderRows()

    expect(rowText('foo')).toBe('Foo')
    expect(rowText('foo--docs')).toBe('Docs')
    expect(rowText('foo--one')).toBe('OneNew')
  })

  it('leaves a badge to the stories of a component when its docs entry lacks the tag by default', () => {
    renderRows()

    expect(rowText('foo')).toBe('Foo')
    expect(rowText('foo--docs')).toBe('Docs')
    expect(rowText('foo--one')).toBe('OneNew')
  })
})
