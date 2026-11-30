const cmp = () => 'Frog'

/**
 * @description The autodocs entry should have a `new` tag.
 */
export default {
  title: 'NRT/AutodocsAndFirstStoryNegating',
  component: cmp,
  tags: ['new', 'autodocs'],
}

export const One = { tags: ['!new'] }
export const Two = {}
export const Three = {}
export const Five = {}
export const Six = {}
