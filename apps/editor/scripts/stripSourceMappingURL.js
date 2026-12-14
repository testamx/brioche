/* eslint-disable @typescript-eslint/no-var-requires */
// Bundled third-party code (DOMPurify) ends with a `//# sourceMappingURL=...` comment pointing to a
// .map file that is not published with this package. Bundlers that read source maps (CRA, Vite)
// then warn "Failed to parse source map" (nhn/tui.editor#2137), so the comment is removed.
module.exports = function stripSourceMappingURL(source) {
  return source.replace(/^\/\/# sourceMappingURL=.*$/gm, '');
};
