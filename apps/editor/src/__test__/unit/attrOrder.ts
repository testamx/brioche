/**
 * Sorts the attributes of every start tag so tests compare HTML content, not attribute
 * order. DOMPurify 3 serializes attributes in a different order than DOMPurify 2, and the
 * order is not part of the editor's contract.
 */
const TAG_RE = /<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(\/?)>/g;
const ATTR_RE = /\s+([^\s=>/]+(?:="[^"]*")?)/g;

export function normalizeAttrs(html: string) {
  return html.replace(TAG_RE, (_, tag: string, attrs: string, selfClose: string) => {
    const list = (attrs.match(ATTR_RE) || []).map((attr) => attr.trim()).sort();

    return `<${tag}${list.length ? ` ${list.join(' ')}` : ''}${selfClose}>`;
  });
}
