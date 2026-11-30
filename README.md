<div align="center">
  <picture style="display: flex; flex-direction: column; align-items: center;">
    <source src="./static/addon-example.avif" type="image/avif" />
    <img style="border-radius: 1rem;"
      src="./static/addon-example.png"
      alt="Example of the addon in use, showing badges next to component entries in the sidebar."
      loading="lazy"
      decoding="async"
      height="247"
    />
  </picture>

  <h1>Storybook Addon - Tag Badges</h1>

  <p>
    This addon displays badges in the <a href="https://storybook.js.org/docs/configure/user-interface/sidebar-and-urls">sidebar</a> and <a href="https://storybook.js.org/docs/essentials/toolbars-and-globals">toolbar</a> of the Storybook UI, next to <code>component</code>, <code>docs</code> or <code>story</code> entries, based on the <a href="https://storybook.js.org/docs/writing-stories/tags">tags</a> defined in your content. Badges can be customised to support your team's workflows.
  </p>

  <p>
    <img src="https://img.shields.io/badge/status-stable-4cc71e" alt="Status: Stable" />
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/commits"><img src="https://img.shields.io/github/commit-activity/m/Sidnioulz/storybook-addon-tag-badges" alt="commit activity" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/commits"><img src="https://img.shields.io/github/last-commit/Sidnioulz/storybook-addon-tag-badges" alt="last commit" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/issues/"><img src="https://img.shields.io/github/issues/Sidnioulz/storybook-addon-tag-badges" alt="open issues" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/actions/workflows/github-code-scanning/codeql"><img src="https://github.com/Sidnioulz/storybook-addon-tag-badges/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main" alt="CodeQL status" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/actions/workflows/continuous-integration.yml"><img src="https://github.com/Sidnioulz/storybook-addon-tag-badges/actions/workflows/continuous-integration.yml/badge.svg?branch=main" alt="CI status" /></a>
    <a href="https://codecov.io/gh/Sidnioulz/storybook-addon-tag-badges"><img src="https://codecov.io/gh/Sidnioulz/storybook-addon-tag-badges/graph/badge.svg?token=4SX3N57XH3" alt="code coverage" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/graphs/contributors"><img src="https://img.shields.io/github/contributors/Sidnioulz/storybook-addon-tag-badges" alt="contributors" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/blob/main/CODE_OF_CONDUCT.md"><img src="https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg" alt="code of conduct: contributor covenant 2.1" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/blob/main/LICENSE"><img src="https://img.shields.io/github/license/Sidnioulz/storybook-addon-tag-badges.svg" alt="license" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/network/members"><img src="https://img.shields.io/github/forks/Sidnioulz/storybook-addon-tag-badges" alt="forks" /></a>
    <a href="https://github.com/Sidnioulz/storybook-addon-tag-badges/stargazers"><img src="https://img.shields.io/github/stars/Sidnioulz/storybook-addon-tag-badges" alt="stars" /></a>
    <a href="https://github.com/sponsors/Sidnioulz"><img src="https://img.shields.io/badge/sponsor-30363D?logo=GitHub-Sponsors&logoColor=#EA4AAA" alt="sponsor this project" /></a>
  </p>
</div>

---

## 📔 Table of Contents

<!-- no toc -->
- [Table of Contents](#-table-of-contents)
- [Installation](#-installation)
- [Default Config](#-default-config)
- [Usage](#-usage)
- [Customise Badge Config](#-customise-badge-config)
- [Global Options](#global-options)
- [Sidebar Config](#-sidebar-config)
- [Workflow Examples](#-workflow-examples)
- [Limitations](#-limitations)
- [Contributing](#-contributing)
- [Support](#-support)
- [Contact](#-contact)
- [Acknowledgments](#-acknowledgments)

## 📦 Installation

```sh
yarn add -D storybook-addon-tag-badges
```

```sh
npm install -D storybook-addon-tag-badges
```

```sh
pnpm install -D storybook-addon-tag-badges
```

In your `.storybook/main.ts` file, add the following:

```ts
// .storybook/main.ts
export default {
  addons: ['storybook-addon-tag-badges'],
}
```

If your project uses [CSF Next](https://storybook.js.org/docs/api/csf/csf-next) (the default in Storybook 11), also register the addon's preview annotations in `.storybook/preview.ts`:

```ts
// .storybook/preview.ts

// Replace your-framework with the framework you are using (e.g., react-vite, nextjs-vite)
import { definePreview } from '@storybook/your-framework'
import tagBadges from 'storybook-addon-tag-badges'

export default definePreview({
  // ...rest of preview
  addons: [tagBadges()], // 👈 register the addon here
})
```

## 🏁 Default Config

This addon comes with a default config, allowing you to get started immediately by adding tags to your content.

### Preconfigured Badges

|                            Preview | Tag patterns                          | Short text            | Suggested use                                                                                                      |
| ---------------------------------: | ------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------ |
|        ![](./static/badge-new.png) | `new`                                 |                       | Recently added components or props/features                                                                        |
|       ![](./static/badge-beta.png) | `alpha`, `beta`, `rc`, `experimental` | `α`, `β`, `rc`, `exp` | Warn that a component or prop is not stable yet                                                                    |
| ![](./static/badge-deprecated.png) | `deprecated`                          | `depr`                | Components or props that should be avoided in new code                                                             |
|   ![](./static/badge-outdated.png) | `outdated`                            | `old`                 | Components with design changes that weren't yet implemented, which can incur extra development costs to your users |
|     ![](./static/badge-danger.png) | `danger`                              | `⚠︎`                   | Components that require particular attention when configuring them (e.g. for with security concerns)               |
|  ![](./static/badge-code-only.png) | `code-only`                           | `code`                | Components that only exist in code, and not in design                                                              |
|    ![](./static/badge-version.png) | `version:*`, `v:*`                    |                       | Per-component versioning                                                                                           |

### Display Logic

By default, all tags are always displayed on the toolbar, but they're only displayed in the sidebar for component entries, and for docs, story or test entries that appear at the top-level. They are not displayed in docs, story or test entries inside an entry that already displays them.

Besides, the addon is limited to one badge per entry in the sidebar. Badges placed first in the configuration will be displayed in priority. For example, the `new` badge will be displayed before the `code-only` badge.

> [!WARNING]
> This means that when you customise this addon's configuration, you should include your customisations **before** spreading the default config object, so that they have a higher priority.

In the sidebar, the label and badge of an entry share a single line, and badges are aligned at the end of the rows, next to Storybook's status icons and context menu button. Rows that show two status icons place their badge further left.

When a row is too narrow for the label and badge, space is split evenly and text truncated. If that happens a lot in your Storybook instance, consider using the `compactSidebar` option described below.

## 👀 Usage

To display preconfigured badges, add the relevant tags to your components, stories, or docs entries.

### Component Badges

To set badges for a component (and its child stories), define `tags` in the component's meta:

```ts
// src/components/Button.stories.ts
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Example/Button',
  component: Button,
  tags: ['autodocs', 'version:1.0.0', 'new'],
}
```

### Story Badges

To add badges to a specific story, add `tags` to the story object itself:

```ts
// src/components/Button.stories.ts
export const Tertiary: StoryObj<typeof Button> = {
  args: {
    variant: 'tertiary',
    size: 'md',
  },
  tags: ['experimental'],
}
```

### Docs Badges

To set badges for a docs entry, pass a `tags` array to the [`docs` parameter](https://storybook.js.org/docs/writing-stories/parameters):

```ts
// src/components/Button.stories.ts
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Example/Button',
  component: Button,
  parameters: {
    docs: {
      tags: ['outdated'],
    },
  },
}
```

## 🛠️ Customise Badge Config

In your manager file, you may redefine the config object used to map tags to badges. Each tag is only rendered once, with the first badge configuration it matches; therefore, make sure to place your overrides to the config first if you also want to keep the default config in place.

```ts
// .storybook/manager.ts
import { addons } from 'storybook/manager-api'
import {
  defaultConfig,
  type TagBadgeParameters,
} from 'storybook-addon-tag-badges/manager-helpers'

addons.setConfig({
  tagBadges: [
    // Add an entry that matches 'frog' and displays a cool badge in the sidebar only
    {
      tags: 'frog',
      badge: {
        text: 'Frog 🐸',
        style: {
          backgroundColor: '#001c13',
          color: '#e0eb0b',
        },
        tooltip: 'This component can catch flies!',
      },
      display: {
        sidebar: [{
            type: 'component',
            skipInherited: true,
        }],
        toolbar: false,
        mdx: true,
      },
    },
    // Place the default config after your custom matchers.
    ...defaultConfig,
  ] satisfies TagBadgeParameters,
})
```

Let's now walk through the different properties of `tagBadges`. Each object in `tagBadges` represents a list of tags to match, and where a match is found, a badge configuration to use and places where the badge should be displayed.

### Tags

The `tags` property defines the tag patterns for which a badge will be displayed. It can be a single pattern or an array of patterns.

A tag pattern can be:

| Pattern type                   | Description                                | Example pattern        | Match outcome      |
| ------------------------------ | ------------------------------------------ | ---------------------- | ------------------ |
| `string`                       | Exact match                                | `'new'`                | `'new'`            |
| `RegExp`                       | Regular Expression                         | `/v\d+\d+\d+/`         | `'v1.0.0'`         |
| `{ prefix: string \| RegExp }` | Match part of a tag before a `:` separator | `{ prefix: 'status' }` | `'status:done'`    |
| `{ prefix: string \| RegExp }` | Match part of a tag after a `:` separator  | `{ suffix: 'a11y' }`   | `'compliant:a11y'` |

---

When `prefix` or `suffix` are used, the tag is split in two on the first `:` separator character. The left-hand side of the tag is compared to `prefix` and the right-hand side (including any additional `:`) to the `suffix`. If you've used a string as `prefix` or `suffix`, the addon will search for an exact match. If you used a `RegExp`, you must add `^` and `$` regular expression delimiters yourself to avoid accidentally matching other tags.

```ts
// As an example, consider the following tags on a story:
const tags = ['v:1.0.0', 'private']

// ✅ The string prefix will only match 'v:1.0.0'
{
  tags: { prefix: 'v' },
  badge: { /* ... */ },
}

// ❌ The RegExp prefix without delimiters will also match 'private'
{
  tags: { prefix: /v/i },
  badge: { /* ... */ },
}

// ✅ The RegExp prefix with delimiters will only match 'v:1.0.0'
{
  tags: { prefix: /^v$/i },
  badge: { /* ... */ },
}
```

### Display (advanced usage)

The `display` property controls where and for what type of content the badges are rendered. It has three sub-properties: `sidebar`, `toolbar` and `mdx`. In the sidebar, tags may be displayed for component, group, docs, story or test entries. In the toolbar, they may be set for docs, story or test entries (as other entry types aren't displayable outside the sidebar). The `mdx` property controls the badges displayed by `MDXBadges` in a MDX file; in MDX, tags may be displayed for component or story entries (when importing CSF stories and using the `of` prop).

The following entry types are rendered by Storybook:

| Icon                              | Name      | Description                                                                |
| --------------------------------- | --------- | -------------------------------------------------------------------------- |
| ![](./static/entry-story.svg)     | story     | One of the component stories written in your CSF files.                    |
| ![](./static/entry-test.svg)      | test      | A test story                                                               |
| ![](./static/entry-docs.svg)      | docs      | A documentation page generated through MDX files or autodocs.              |
| ![](./static/entry-component.svg) | component | The grouping of a component's stories and autodocs page.                   |
| ![](./static/entry-group.svg)     | group     | A generic group containing unattached MDX docs, stories and/or components. |

To control where badges are shown, you pass conditions to the `sidebar`, `toolbar` and `mdx` keys. You can either specify a single condition, or an array of conditions (in which case matching any condition for a given tag causes it to be used).

For `mdx` and `toolbar` display properties, the conditions can either be a boolean (to always or never display the badge) or a string (matching an entry type):
* `false`: the badge should never be displayed
* `true`: the badge should always be displayed
* `string`: the badge should be displayed

| Type            | Description                         | Example  | MDX outcome              | Toolbar outcome             |
| --------------- | ----------------------------------- | -------- | ------------------------ | --------------------------- |
| `ø` _(not set)_ | Use default behaviour               |          | `['component', 'story']` | `['docs', 'story', 'test']` |
| `false`         | Never display badge                 | `false`  | `[]`                     | `[]`                        |
| `true`          | Always display badge                | `true`   | `['component', 'story']` | `['docs', 'story', 'test']` |
| `string`        | Display only for that type of entry | `'docs'` | `[]`                     | `['docs']`                  |

For the `sidebar` property, things are more complicated. You must choose for which entries to display badges and whether a badge should be displayed for an entry when its parent entry already displays the same badge.

For instance, of a component entry has a `new` badge, you must decide if you also want its individual stories to show the `new` badge. Tags inherited from parents are skipped in the default configuration.

A condition for the sidebar takes two properties:

| Property        | Description                                                                                             | Type      | Example value |
| --------------- | ------------------------------------------------------------------------------------------------------- | --------- | ------------- |
| `type`          | The type of entry to match                                                                              | `string`  | `'docs'`      |
| `skipInherited` | Whether to skip showing the badge if an ancestor entry in the UI already shows a badge for the same tag | `boolean` | `true`        |

Using the default config for `display` is heavily recommended. It is defined as follows:
```ts
const DISPLAY_DEFAULTS = {
  mdx: ['story', 'component'],
  sidebar: [
    { type: 'story', skipInherited: true },
    { type: 'test', skipInherited: true },
    { type: 'docs', skipInherited: true },
    { type: 'component', skipInherited: false },
    { type: 'group', skipInherited: false },
  ],
  toolbar: ['docs', 'story', 'test'],
}
```

### Badge

The `badge` property defines the appearance and content of the badge to display. It can be either a static object or a function that dynamically generates the badge based on the matched content and tag.

#### Static Badge Object

The object has the following properties:

| Name          | Type                             | Description                                                                                    | Example                                                             |
| ------------- | -------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **text**      | `string`                         | The text displayed in the badge (required).                                                    | 'New Story'                                                         |
| **shortText** | `string?`                        | Text shown by [compact sidebar](#compact-sidebar) badges instead of `text`. Ignored elsewhere. | 'new'                                                               |
| **style**     | `string \| object`               | Preset color, or a CSS properties object.                                                      | `'turquoise'` \| `{ color: 'red', fontSize: '1rem' }`               |
| **tooltip**   | `string \| BadgeTooltipMessage?` | A tooltip shown in the toolbar only.                                                           | `{ title: 'New Component', desc: 'Recently added to the library' }` |

#### Style presets

The following preset colors are defined:
* grey
* green
* turquoise
* blue
* purple
* pink
* red
* orange
* yellow

#### Custom Style

To customise the look of your badges, you may pass an object of CSS properties to the `style` prop. The object is consumed by [`storybook/theming`](https://storybook.js.org/docs/configure/user-interface/theming#using-the-theme-for-addon-authors) and ultimately by [emotion](https://emotion.sh/docs/introduction).

> [!NOTE]
> The `borderColor` property, if set, will be passed to an inner box-shadow and then deleted.

> [!NOTE]
> The margin on the side of the badge cannot be removed. It is reserved for the Vitest addon and other future Storybook UI features.

Example of a custom style:

```ts
// .storybook/manager.ts
import { addons } from 'storybook/manager-api'
import {
  defaultConfig,
  type TagBadgeParameters,
} from 'storybook-addon-tag-badges/manager-helpers'

addons.setConfig({
  tagBadges: [
    {
      tags: 'stylish',
      badge: {
        text: 'Stylish!',
        style: {
          background:
            'linear-gradient(to right in lch, rgb(255, 41, 91) 0%, rgb(177, 75, 255) 100%)',
          borderColor: 'transparent',
          borderRadius: 0,
          color: '#111',
          fontWeight: 'bold',
          fontFamily: 'monospace',
          letterSpacing: '0.05em',
          fontVariant: 'small-caps',
          padding: '0.5em',
        },
        tooltip: `This component can help create strong brand moments.`,
      },
    },
    ...defaultConfig,
  ] satisfies TagBadgeParameters,
})
```

#### Dynamic Badge Functions

Dynamic badge functions allow you to customize the badge based on the current entry and matched tag. They must return a valid badge object as documented above. They receive an object parameter with the following properties:

- `context`: Whether the badge is being rendered in `mdx` or in the Storybook `sidebar` or `toolbar`
- `entry`: The current HashEntry (component, story, etc.), with an `id` and/or `name`, a `type`, and `tags` (except if using badges in `mdx` with MdxBadges, as the `entry` is not loadable in that context)
- `getTagParts`, `getTagPrefix`, `getTagSuffix`: Utility functions to extract parts of the tag
- `tag`: The matched tag string

Example of a dynamic badge function:

```ts
// .storybook/manager.ts
import { addons } from 'storybook/manager-api'
import {
  defaultConfig,
  type TagBadgeParameters,
} from 'storybook-addon-tag-badges/manager-helpers'

addons.setConfig({
  tagBadges: [
    {
      tags: { prefix: 'version' },
      badge: ({ entry, getTagSuffix, tag }) => {
        const version = getTagSuffix(tag)
        const isUnstable = version.startsWith('0')
        return {
          text: `v${version}`,
          style: version.startsWith('0') ? 'pink' : 'blue',
          tooltip: `Version ${version}${isUnstable ? ' (unstable)' : ''}`,
        }
      },
    },
    ...defaultConfig,
  ] satisfies TagBadgeParameters,
})
```

### Tooltip

Badges may have a tooltip when displayed in the toolbar. The tooltip is disabled in the sidebar to avoid conflicting with the sidebar's function, though feedback is welcome on this.

You may pass a string for a simple text tooltip, shown when hovering or focusing the badge. You may also pass a `BadgeTooltipMessage` object (exported by this addon) to display a richer popover, opened by clicking the badge:

* `title`: The title of the tooltip *[string]*
* `desc`: Secondary text for the tooltip *[string]*
* `links`: An optional array of link objects displayed as buttons *[object[]]*
  * `title`: The title of the link
  * `href`: The URL to which the link points (navigates in-place)
  * `onClick`: A callback when the link is clicked (can be used to navigate in a new browser tab)

## Global Options

Global options apply to your whole Storybook. Set them with `tagBadgesOptions` in your manager config.

### Compact Sidebar

With `compactSidebar`, every sidebar badge renders as a 40px wide pill, so that badges line up and labels keep most of the row. The pill shows the badge's [`shortText`](#static-badge-object), or the start of its `text`. Hovering a row, or focusing it with the keyboard, shows its whole badge over the pill, on one line that ends with an ellipsis if the row is too narrow. Toolbar and MDX badges are not affected.

```ts
// .storybook/manager.ts
import { addons } from 'storybook/manager-api'

addons.setConfig({
  tagBadgesOptions: {
    compactSidebar: true,
  },
})
```

Touch screens only show the pill.

### Legacy Tag Intersection

The addon computes the tags of `component` and `group` entries itself, by computing the intersection of its child entries. This is the behaviour that Storybook used internally between versions 8.4 and 10.6. Storybook 11 introduced a new logic, which can be less intuitive for end users because it treats docs entries slightly differently from stories for inheritance purposes.

The `legacyTagIntersection` option, which is enabled by default, uses the legacy intersection model. Turn the option off to have sidebar badges match the tags Storybook gives components and groups:

```ts
// .storybook/manager.ts
import { addons } from 'storybook/manager-api'

addons.setConfig({
  tagBadgesOptions: {
    legacyTagIntersection: false,
  },
})
```

The option changes nothing on Storybook versions that already compute the tags of components and groups this way.

## Sidebar Config

This addon uses the [sidebar `renderLabel` and `renderAriaLabel` options](https://storybook.js.org/docs/configure/user-interface/sidebar-and-urls) to display badges in the sidebar. `renderLabel` shows the badge next to the entry's name, and `renderAriaLabel` adds the badge's text to the entry's accessible name, e.g. "Button. Deprecated", so that screen readers announce it.

The addon keeps the other `sidebar` options you set, like `showRoots` or `filters`. If you set a `renderLabel` other than the addon's, the addon does not modify it and skips `renderAriaLabel` too. You can choose to call the addon's `renderLabel` and `renderAriaLabel` functions inside your own, passing all arguments through. 

```tsx
// .storybook/manager.tsx
import React from 'react'
import { addons } from 'storybook/manager-api'
import {
  renderAriaLabel,
  renderLabel,
  Sidebar,
} from 'storybook-addon-tag-badges/manager-helpers'

addons.setConfig({
  sidebar: {
    renderLabel: (item, api, context) => {
      // Customise your own items, with no badge support.
      if (item.name === 'Support') {
        return '🛟 Get Support'
      }

      // Customise items with badge support by wrapping in Sidebar.
      if (item.type === 'docs') {
        return <Sidebar item={item}>{item.name} [doc]</Sidebar>
      }

      // Badges for every item not customised by you.
      return renderLabel(item, api, context)
    },
    renderAriaLabel: (item, api, context) => {
      // Describe your own items the way renderLabel shows them.
      if (item.name === 'Support') {
        return 'Get Support'
      }

      // Pass the name shown in Sidebar to keep the badge in the label.
      if (item.type === 'docs') {
        return renderAriaLabel(
          { ...item, name: `${item.name} [doc]` },
          api,
          context,
        )
      }

      return renderAriaLabel(item, api, context)
    },
  },
})
```

`renderLabel` returns `undefined` for entries that never show a badge, such as roots, so that Storybook renders their default label.

## Using Badges in MDX

This addon provides two ways for you to include badges in your MDX files. A `MDXBadges` component takes a CSF meta or CSF story as a parameter and renders badges based on this parameter's tags. A `CustomBadge` component lets you create your own badge independently from tags.

### MDXBadges

This component works like `@storybook/addon-docs/blocks` components `Title`, `Subtitle`, etc. It takes an `of` prop, which may receive either a CSF meta (the default export of a CSF file) or an individual story. Say you have a Button component implemented, the below example shows how to create your custom MDX page with automatic badges:

```mdx
import { Canvas, Heading, Meta, Title } from '@storybook/addon-docs/blocks'
import { MDXBadges } from 'storybook-addon-tag-badges/manager-helpers'

import ButtonStoriesMeta, * as CSF from './Button.stories'

<Meta of={ButtonStoriesMeta} />

<MDXBadges of={ButtonStoriesMeta} />
<Title of={ButtonStoriesMeta} />

{CSF.__namedExportsOrder.map((storyName) => <section key={storyName}>
  <Heading>{storyName} <MDXBadges of={CSF[storyName]} /></Heading>
  <Canvas of={CSF[storyName]} />
</section>)}
```

You can control which tags generate a badge in `MDXBadges` with the `mdx` sub-property of the `display` property in your addon configuration.

### CustomBadge

If you want to create your own custom badges on the fly, you may import and use the `CustomBadge` component.

```tsx
import { CustomBadge } from 'storybook-addon-tag-badges/manager-helpers'

<CustomBadge text="My text" style="turquoise" />
```

## 📝 Workflow Examples

This repository contains examples on how to support various workflows with Storybook badges:

- Market segmentation
- Separating functional from branded components
- Compliance state for checks like a11y, brand, QA
- Component composition patterns
- Use of external dependencies
- Smart components

To see these in action, check out the repository and run the local Storybook instance:

```sh
git clone https://github.com/Sidnioulz/storybook-addon-tag-badges.git
cd storybook-addon-tag-badges
pnpm i
pnpm start
```

## 🐌 Limitations

### Per-Story Config

This addon does not support changing the badge config for a specific story, and never will. This is because parts of the Storybook UI, like the sidebar, are rendered in a context where story data is not loaded. Storybook has stopped preloading all story data in v7, to improve performance.

As a result, we need to create sidebar tags without access to story-specific data. This addon uses the [core addon API](https://storybook.js.org/docs/addons/addons-api#core-addon-api) to read your configuration, and so the way to customise the rendering of a specific badge is to use [dynamic badge functions](<(#dynamic-badge-functions)>). Those functions can exploit a story's ID, title, or tag content to customise the rendered badge, as examples below will show.

### Component Tags

In Storybook, your MDX and CSF files are converted to `docs`, `component`, `group` and `story` entries to render the sidebar, each with their own semantics. `docs` and `story` entries directly inherit the tags defined in `parameters.docs.tags` and in the [CSF `meta`](https://storybook.js.org/docs/api/csf#default-export), respectively.

This addon processes tag inheritance slightly differently from Storybook 11 and more recent. For each `component` or `group` entry, the addon computes the intersection of all its child entries' tags. If a tag is present in every child entry, it is hoisted up to the `component` or `group` entry. Tags that are only present in some child entries are not hoisted up.

For example, for a component that defines the tag `version:1.2.0` in its `meta`, and has one story that defines an additional tag `deprecated`, the component entry will only have the `version:1.2.0` tag defined. In particular, if a component `meta` defines two tags `outdated` and `version:1.1.0`, but one story explicitly removes the tag `outdated` (by adding `!outdated`), then the component entry will only have tag `version:1.1.0`.

This behaviour can be disabled by turning [`legacyTagIntersection`](#legacy-tag-intersection) off, in which case the addon prints tags as served by Storybook. We do not recommend disabling the option as Storybook's own behaviour can be less intuitive for users not deeply accustomed to Storybook's data model.


### Sidebar Space

Storybook only renders the sidebar rows that are in view, and relies on every row having the same height to do so. Sidebar labels and badges therefore can't wrap onto several lines, and are truncated when a row is too narrow, e.g. for deeply nested entries. Keep the text of sidebar badges short, and use the toolbar or MDX badges, which show full text, for longer descriptions. Use the [`display` option](#display-advanced-usage) to show a badge in the toolbar but not in the sidebar, or turn on the [compact sidebar](#compact-sidebar) to give labels most of the row.

## 👩🏽‍💻 Contributing

### Code of Conduct

Please read the [Code of Conduct](https://github.com/Sidnioulz/storybook-addon-tag-badges/blob/main/CODE_OF_CONDUCT.md) first.

### Developer Certificate of Origin

To ensure that contributors are legally allowed to share the content they contribute under the license terms of this project, contributors must adhere to the [Developer Certificate of Origin](https://developercertificate.org/) (DCO). All contributions made must be signed to satisfy the DCO. This is handled by a Pull Request check.

> By signing your commits, you attest to the following:
>
> 1. The contribution was created in whole or in part by you and you have the right to submit it under the open source license indicated in the file; or
> 2. The contribution is based upon previous work that, to the best of your knowledge, is covered under an appropriate open source license and you have the right under that license to submit that work with modifications, whether created in whole or in part by you, under the same open source license (unless you are permitted to submit under a different license), as indicated in the file; or
> 3. The contribution was provided directly to you by some other person who certified 1., 2. or 3. and you have not modified it.
> 4. You understand and agree that this project and the contribution are public and that a record of the contribution (including all personal information you submit with it, including your sign-off) is maintained indefinitely and may be redistributed consistent with this project or the open source license(s) involved.

### Getting Started

This project uses PNPM as a package manager.

- See the [installation instructions for PNPM](https://pnpm.io/installation)
- Run `pnpm i`

### Useful commands

- `pnpm start` starts the local Storybook
- `pnpm build` builds and packages the addon code
- `pnpm pack` makes a local tarball to be used as a NPM dependency elsewhere
- `pnpm test` runs unit tests

### Migrating to a later Storybook version

If you want to migrate the addon to support the latest version of Storyboook, you can check out the [addon migration guide](https://storybook.js.org/docs/addons/addon-migration-guide).

### Release System

This package auto-releases on pushes to `main` with [semantic-release](https://github.com/semantic-release/semantic-release). No changelog is maintained and the version number in `package.json` is not synchronised.

## 🆘 Support

Please [open an issue](https://github.com/Sidnioulz/storybook-addon-tag-badges/issues/new) for bug reports or code suggestions. Make sure to include a working Minimal Working Example for bug reports. You may use [storybook.new](https://new-storybook.netlify.app/) to bootstrap a reproduction environment.

## ✉️ Contact

Steve Dodier-Lazaro · `@Frog` on the [Storybook Discord](https://discord.gg/storybook) - [LinkedIn](https://www.linkedin.com/in/stevedodierlazaro/)

Project Link: [https://github.com/Sidnioulz/storybook-addon-tag-badges](https://github.com/Sidnioulz/storybook-addon-tag-badges)

## 💛 Acknowledgments

### Thanks

- [Jim Drury](https://github.com/geometricpanda) for his groundbreaking working on the original Badges Addon; I am a mere copy-cat
- [Michael Shilman](https://github.com/shilman) for his help with addon internals and his feedback
- All the contributors to the [Storybook addon kit](https://github.com/storybookjs/addon-kit)

### Built With

[![Dependabot](https://img.shields.io/badge/Dependabot-025E8C?logo=dependabot&logoColor=white)](https://github.com/dependabot)
[![ESLint](https://img.shields.io/badge/ESLint-4b32c3?logo=eslint&logoColor=white)](https://eslint.org/)
[![GitHub](https://img.shields.io/badge/GitHub-0d1117?logo=github&logoColor=white)](https://github.com/solutions/ci-cd)
[![Prettier](https://img.shields.io/badge/Prettier-f8bc45?logo=prettier&logoColor=black)](https://prettier.io/)
[![Semantic-Release](https://img.shields.io/badge/semantic--release-cccccc?logo=semantic-release&logoColor=black)](https://github.com/semantic-release/semantic-release)
[![Storybook](https://cdn.jsdelivr.net/gh/storybookjs/brand@main/badge/badge-storybook.svg)](https://storybook.js.org/)
[![tsup](https://img.shields.io/badge/tsup-fde047)](https://tsup.egoist.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Vitest-acd268?logo=vitest&logoColor=black)](https://https://vitest.dev/)
