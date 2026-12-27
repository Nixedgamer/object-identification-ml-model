// node build/package.mjs [win32|darwin|linux] [x64|arm64] -> dist/Fhemti-<system>-<arch>.zip (or .tar.gz)
import { packager } from '@electron/packager';
import { execFileSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..'), [platform = process.platform, arch = process.arch] = process.argv.slice(2);
const [dir] = await packager({
  dir: root, out: path.join(root, 'dist'), overwrite: true, platform, arch, prune: true, asar: true, icon: path.join(root, 'electron', 'icon'),
  name: 'Fhemti', executableName: platform === 'linux' ? 'fhemti' : 'Fhemti', appCategoryType: 'public.app-category.education',
  ignore: [/^\/(dist|test|build)($|\/)/, /^\/\.gitignore$/, /^\/README\.md$/],
  win32metadata: { CompanyName: 'Fhemti', FileDescription: 'Fhemti', ProductName: 'Fhemti' },
});
const name = `Fhemti-${{ win32: 'windows', darwin: 'mac', linux: 'linux' }[platform]}-${arch}`, linux = platform === 'linux', file = path.join(root, 'dist', name + (linux ? '.tar.gz' : '.zip'));
if (existsSync(file)) rmSync(file);
const cwd = path.dirname(dir), base = path.basename(dir);
if (linux) execFileSync('tar', ['-czf', file, base], { cwd, stdio: 'inherit' });
else if (process.platform === 'win32') execFileSync('powershell', ['-NoProfile', '-Command', `Compress-Archive -Path '${dir}' -DestinationPath '${file}'`], { stdio: 'inherit' });
else execFileSync('zip', ['-qry', file, base], { cwd, stdio: 'inherit' });
console.log(file);
