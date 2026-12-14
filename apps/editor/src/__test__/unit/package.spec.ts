import fs from 'fs';
import path from 'path';

const root = path.resolve(__dirname, '../../..');

function filesIn(dir: string, ext: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return filesIn(fullPath, ext);
    }

    return entry.name.endsWith(ext) ? [fullPath] : [];
  });
}

describe('published package', () => {
  // nhn/tui.editor#2662: '@t/*' is a path alias of this repository and does not exist for users.
  it('type declarations only use paths that resolve in node_modules', () => {
    const offending = filesIn(path.join(root, 'types'), '.d.ts').filter((file) =>
      /from '@t\//.test(fs.readFileSync(file, 'utf8'))
    );

    expect(offending).toEqual([]);
  });

  // nhn/tui.editor#2137: a sourceMappingURL to a missing .map file makes bundlers warn.
  it('built files do not reference source maps that are not shipped', () => {
    const dist = path.join(root, 'dist');
    const missing: string[] = [];

    filesIn(dist, '.js').forEach((file) => {
      const source = fs.readFileSync(file, 'utf8');
      const refs = source.match(/^\/\/# sourceMappingURL=(?!data:)(.+)$/gm) || [];

      refs.forEach((ref) => {
        const mapFile = ref.replace('//# sourceMappingURL=', '').trim();

        if (!fs.existsSync(path.join(path.dirname(file), mapFile))) {
          missing.push(`${path.relative(root, file)} -> ${mapFile}`);
        }
      });
    });

    expect(missing).toEqual([]);
  });
});
