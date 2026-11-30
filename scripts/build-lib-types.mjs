import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const typesDir = path.resolve(rootDir, 'dist-lib/types');
const styledSystemSrc = path.resolve(rootDir, 'styled-system');
const styledSystemDest = path.resolve(typesDir, 'styled-system');

fs.rmSync(typesDir, { recursive: true, force: true });

const tscBin = path.resolve(rootDir, 'node_modules/typescript/bin/tsc');

execFileSync(process.execPath, [tscBin, '-p', 'tsconfig.lib.json'], {
  cwd: rootDir,
  stdio: 'inherit',
});

function copyDtsFiles(srcDir, destDir) {
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDtsFiles(srcPath, destPath);
    } else if (entry.name.endsWith('.d.ts')) {
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyDtsFiles(styledSystemSrc, styledSystemDest);

function rewriteStyledSystemImports(dir) {
  let rewrittenCount = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      rewrittenCount += rewriteStyledSystemImports(fullPath);
      continue;
    }
    if (!entry.name.endsWith('.d.ts')) {
      continue;
    }
    const content = fs.readFileSync(fullPath, 'utf8');
    if (!content.includes('styled-system/')) {
      continue;
    }
    const updated = content.replace(
      /(['"])styled-system\/([^'"]+)\1/g,
      (_match, quote, subpath) => {
        const target = path.join(styledSystemDest, subpath);
        let rel = path.relative(path.dirname(fullPath), target).replace(/\\/g, '/');
        if (!rel.startsWith('.')) {
          rel = `./${rel}`;
        }
        return `${quote}${rel}${quote}`;
      }
    );
    if (updated !== content) {
      fs.writeFileSync(fullPath, updated, 'utf8');
      rewrittenCount += 1;
    }
  }
  return rewrittenCount;
}

const rewritten = rewriteStyledSystemImports(typesDir);
console.log(
  `Emitted forgekit-ui TypeScript declarations in dist-lib/types (rewrote styled-system imports in ${rewritten} .d.ts files).`
);
