// Shared inline-markup parser: **bold**, *italic*, and bare https:// URLs.
export function parseInline(s) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s]+)/g;
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    const tok = m[0];
    if (tok.startsWith("**")) out.push({ text: tok.slice(2, -2), bold: true });
    else if (tok.startsWith("*")) out.push({ text: tok.slice(1, -1), italics: true });
    else out.push({ text: tok, link: tok });
    last = m.index + tok.length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}

export const plain = (s) => parseInline(s).map((p) => p.text).join("");
