/** Replace `{key}` tokens in a content string, e.g. "© {year} Name". */
export function interpolate(template = '', values = {}) {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  );
}
