// The colours of the code blocks (Expressive Code): the site's palette, one theme each for dark and light. The blocks' own
// ground and frame come from Starlight's tokens (custom.css). Every colour is over 4.5:1 on that ground.
const theme = (name, type, c) => ({
  name,
  type,
  colors: { 'editor.background': c.bg, 'editor.foreground': c.text },
  tokenColors: [
    { settings: { foreground: c.text, background: c.bg } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.soft, fontStyle: 'italic' } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string', 'constant.other.symbol', 'markup.inline.raw'], settings: { foreground: c.string } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'support.constant', 'variable.parameter.option'], settings: { foreground: c.number } },
    { scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'meta.preprocessor', 'entity.name.tag'], settings: { foreground: c.keyword } },
    { scope: ['entity.name.function', 'support.function', 'entity.name.command', 'meta.function-call.generic', 'entity.name.section', 'markup.heading'], settings: { foreground: c.name } },
    { scope: ['entity.name.type', 'support.type', 'support.class', 'entity.other.attribute-name', 'support.type.property-name', 'meta.object-literal.key', 'entity.name.tag.yaml', 'variable.other.assignment', 'keyword.other.definition.ini'], settings: { foreground: c.key } },
    { scope: ['markup.deleted', 'invalid'], settings: { foreground: c.bad } },
    { scope: ['markup.inserted'], settings: { foreground: c.name } },
  ],
});
export const codeThemes = [
  theme('sidecar-dark', 'dark', { bg: '#0d0b20', text: '#e3e1fb', soft: '#a7a2d6', string: '#ffb9a8', number: '#ffd166', keyword: '#e39bff', name: '#a9a6ff', key: '#c5c3ff', bad: '#ff8a70' }),
  theme('sidecar-light', 'light', { bg: '#f1f0fd', text: '#211e45', soft: '#5f5a92', string: '#9a3113', number: '#7a4c00', keyword: '#8a2bb0', name: '#443fcc', key: '#322da8', bad: '#a93414' }),
];
