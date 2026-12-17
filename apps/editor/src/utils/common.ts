import isUndefined from 'tui-code-snippet/type/isUndefined';
import isNull from 'tui-code-snippet/type/isNull';
import forEachOwnProperties from 'tui-code-snippet/collection/forEachOwnProperties';

import { LinkAttributeNames, LinkAttributes } from '@t/editor';

export const isMac = /Mac/.test(navigator.platform);
const reSpaceMoreThanOne = /[\u0020]+/g;
// `-` must be escaped: `+-.` is the range from '+' to '.', which includes ',' (nhn/tui.editor#2813)
const reEscapeChars = /[>(){}[\]+\-.!#|]/g;
const reEscapeHTML = /<([a-zA-Z_][a-zA-Z0-9\-._]*)(\s|[^\\>])*\/?>|<(\/)([a-zA-Z_][a-zA-Z0-9\-._]*)\s*\/?>|<!--[^-]+-->|<([a-zA-Z_][a-zA-Z0-9\-.:/]*)>/g;
const reBackSlash = /\\/g;
// text that looks like an HTML entity, e.g. the literal text `&amp;`
const reEntityLike = /&(?=#\d+;|#x[\da-f]+;|[a-z][a-z\d]*;)/gi;
const reEscapePairedChars = /[*_~`]/g;
const reMdImageSyntax = /!\[.*\]\(.*\)/g;
const reEscapedCharInLinkSyntax = /[[\]]/g;

const XMLSPECIAL = '[&<>"]';
const reXmlSpecial = new RegExp(XMLSPECIAL, 'g');

function replaceUnsafeChar(char: string) {
  switch (char) {
    case '&':
      return '&amp;';
    case '<':
      return '&lt;';
    case '>':
      return '&gt;';
    case '"':
      return '&quot;';
    default:
      return char;
  }
}

export function escapeXml(text: string) {
  if (reXmlSpecial.test(text)) {
    return text.replace(reXmlSpecial, replaceUnsafeChar);
  }
  return text;
}

/**
 * Brioche never sends usage statistics. TOAST UI Editor used to report the
 * host name to NHN's Google Analytics; the function is kept as a no-op so
 * existing imports keep working.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-function
export function sendHostName() {}

export function includes<T>(arr: T[], targetItem: T) {
  return arr.indexOf(targetItem) !== -1;
}

const availableLinkAttributes: LinkAttributeNames[] = ['rel', 'target', 'hreflang', 'type'];
// Text that would be read as inline syntax anywhere in the line: escape all special characters.
const reMarkdownTextToEscapeMap = {
  codeblock: /(^ {4}[^\n]+\n*)+/,
  seTextheading: /^([^\n]+)\n *(=|-){2,} */,
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +["(]([^\n]+)[")])? */,
  link: /!?\[.*\]\(.*\)/,
  reflink: /!?\[.*\]\s*\[([^\]]*)\]/,
  verticalBar: /\u007C/,
};

// Text that would start a block (list, heading, quote...): escaping its first marker is enough.
// Escaping every character of the line broke URLs: `- www.a.com` became `\- www\.a\.com`
// (nhn/tui.editor#3256).
const reBlockStartToEscape = [
  /^( *)(\*+|-+|\++)( )/, // bullet list
  /^( *\d+)(\.|\))( )/, // ordered list: escape the delimiter after the number
  /^( *)(#)(#{0,5}(?: |$))/, // ATX heading
  /^( *)(>)()/, // blockquote
  /^( *)([*_-])((?: *[*_-]){2,} *$)/, // thematic break
  /^( *)(`|~)((?:`|~){2,})/, // fenced code block
];

export function sanitizeLinkAttribute(attribute: LinkAttributes) {
  if (!attribute) {
    return null;
  }

  const linkAttributes: LinkAttributes = {};

  availableLinkAttributes.forEach((key) => {
    if (!isUndefined(attribute[key])) {
      linkAttributes[key] = attribute[key];
    }
  });

  return linkAttributes;
}

export function repeat(text: string, count: number) {
  let result = '';

  for (let i = 0; i < count; i += 1) {
    result += text;
  }

  return result;
}

function isNeedEscapeText(text: string) {
  let needEscape = false;

  forEachOwnProperties(reMarkdownTextToEscapeMap, (reMarkdownTextToEscape) => {
    if (reMarkdownTextToEscape.test(text)) {
      needEscape = true;
    }
    return !needEscape;
  });

  return needEscape;
}

export function escapeTextForLink(text: string) {
  const imageSyntaxRanges: [number, number][] = [];
  let result = reMdImageSyntax.exec(text);

  while (result) {
    imageSyntaxRanges.push([result.index, result.index + result[0].length]);
    result = reMdImageSyntax.exec(text);
  }

  return text.replace(reEscapedCharInLinkSyntax, (matched, offset) => {
    const isDelimiter = imageSyntaxRanges.some((range) => offset > range[0] && offset < range[1]);

    return isDelimiter ? matched : `\\${matched}`;
  });
}

export function escape(text: string) {
  const aheadReplacer = (matched: string) => `\\${matched}`;

  let escapedText = text.replace(reSpaceMoreThanOne, ' ');

  // every literal backslash is doubled, so that any number of them survives a round trip
  // (nhn/tui.editor#2546)
  escapedText = escapedText.replace(reBackSlash, '\\\\');

  escapedText = escapedText.replace(reEscapePairedChars, aheadReplacer);
  escapedText = escapedText.replace(reEntityLike, aheadReplacer);

  if (reEscapeHTML.test(escapedText)) {
    escapedText = escapedText.replace(reEscapeHTML, aheadReplacer);
  }

  if (isNeedEscapeText(escapedText)) {
    escapedText = escapedText.replace(reEscapeChars, aheadReplacer);
  } else {
    reBlockStartToEscape.some((reBlockStart) => {
      if (reBlockStart.test(escapedText)) {
        escapedText = escapedText.replace(
          reBlockStart,
          (_, before: string, marker: string, after: string) => `${before}\\${marker}${after}`
        );

        return true;
      }

      return false;
    });
  }

  return escapedText;
}

export function quote(text: string) {
  let result;

  if (text.indexOf('"') === -1) {
    result = '""';
  } else {
    result = text.indexOf("'") === -1 ? "''" : '()';
  }

  return result[0] + text + result[1];
}

export function isNil(value: unknown): value is null | undefined {
  return isNull(value) || isUndefined(value);
}

export function shallowEqual(o1: Record<string, any> | null, o2: Record<string, any> | null) {
  if (o1 === null && o1 === o2) {
    return true;
  }
  if (typeof o1 !== 'object' || typeof o2 !== 'object' || isNil(o1) || isNil(o2)) {
    return o1 === o2;
  }
  for (const key in o1) {
    if (o1[key] !== o2[key]) {
      return false;
    }
  }
  for (const key in o2) {
    if (!(key in o1)) {
      return false;
    }
  }

  return true;
}

export function last<T>(arr: T[]) {
  return arr[arr.length - 1];
}

export function between(value: number, min: number, max: number) {
  return value >= min && value <= max;
}

function isObject(obj: unknown): obj is object {
  return typeof obj === 'object' && obj !== null;
}

export function deepMergedCopy<T1 extends Record<string, any>, T2 extends Record<string, any>>(
  targetObj: T1,
  obj: T2
) {
  const resultObj = { ...targetObj } as T1 & T2;

  if (targetObj && obj) {
    Object.keys(obj).forEach((prop: keyof T2) => {
      if (isObject(resultObj[prop])) {
        if (Array.isArray(obj[prop])) {
          resultObj[prop as keyof T1 & T2] = deepCopyArray(obj[prop]);
        } else if (resultObj.hasOwnProperty(prop)) {
          resultObj[prop] = deepMergedCopy(resultObj[prop], obj[prop]);
        } else {
          resultObj[prop as keyof T1 & T2] = deepCopy(obj[prop]);
        }
      } else {
        resultObj[prop as keyof T1 & T2] = obj[prop];
      }
    });
  }

  return resultObj;
}

export function deepCopyArray<T extends Array<any>>(items: T): T {
  return items.map((item) => {
    if (isObject(item)) {
      return Array.isArray(item) ? deepCopyArray(item) : deepCopy(item);
    }
    return item;
  }) as T;
}

export function deepCopy<T extends Record<string, any>>(obj: T) {
  const keys = Object.keys(obj);

  if (!keys.length) {
    return obj;
  }

  return keys.reduce((acc, prop: keyof T) => {
    if (isObject(obj[prop])) {
      acc[prop] = Array.isArray(obj[prop]) ? deepCopyArray(obj[prop]) : deepCopy(obj[prop]);
    } else {
      acc[prop] = obj[prop];
    }
    return acc;
  }, {} as T);
}

export function assign(targetObj: Record<string, any>, obj: Record<string, any> = {}) {
  Object.keys(obj).forEach((prop) => {
    if (targetObj.hasOwnProperty(prop) && typeof targetObj[prop] === 'object') {
      if (Array.isArray(obj[prop])) {
        targetObj[prop] = obj[prop];
      } else {
        assign(targetObj[prop], obj[prop]);
      }
    } else {
      targetObj[prop] = obj[prop];
    }
  });
  return targetObj;
}

export function getSortedNumPair(valueA: number, valueB: number) {
  return valueA > valueB ? [valueB, valueA] : [valueA, valueB];
}
