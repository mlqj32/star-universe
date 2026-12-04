import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataSource = fs.readFileSync(path.join(root, 'js', 'data.js'), 'utf8');
const photoSource = fs.readFileSync(path.join(root, 'js', 'planetPhotos.js'), 'utf8');

const ids = [...dataSource.matchAll(/id:\s*'([^']+)'/g)].map((match) => match[1]);
const photoIds = [...photoSource.matchAll(/^  ([a-z0-9]+):\s*\{/gm)].map((match) => match[1]);
const modelIds = [...photoSource.matchAll(/^  ([a-z0-9]+):\s*'textures\/planets/gm)].map((match) => match[1]);
const noImageBlock = photoSource.match(/NO_DIRECT_IMAGE_IDS = Object\.freeze\(\[([^\]]+)\]/m)?.[1] ?? '';
const noImageIds = noImageBlock.match(/'([^']+)'/g)?.map((id) => id.slice(1, -1)) ?? [];
const coveredIds = new Set([...photoIds, ...modelIds, ...noImageIds]);
const missingIds = ids.filter((id) => !coveredIds.has(id));
const extraIds = [...coveredIds].filter((id) => !ids.includes(id));

const localImageRefs = [...photoSource.matchAll(/\$\{PHOTO_ROOT\}([^`}]+)/g)].map((match) => `image/planet-photos/${match[1]}`);
const missingFiles = [...new Set(localImageRefs)].filter((relative) => !fs.existsSync(path.join(root, relative)));

console.log(`天体总数: ${ids.length}`);
console.log(`影像档案: ${photoIds.length} 个`);
console.log(`表面模型: ${modelIds.length} 个`);
console.log(`明确无直接影像: ${noImageIds.length} 个`);
console.log(`本地影像引用: ${new Set(localImageRefs).size} 个`);

if (missingIds.length || extraIds.length || missingFiles.length) {
  if (missingIds.length) console.error(`缺少档案: ${missingIds.join(', ')}`);
  if (extraIds.length) console.error(`多余档案: ${extraIds.join(', ')}`);
  if (missingFiles.length) console.error(`缺少本地文件: ${missingFiles.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log('覆盖检查通过：所有项目天体均有影像、模型或明确的无直接影像记录。');
}
