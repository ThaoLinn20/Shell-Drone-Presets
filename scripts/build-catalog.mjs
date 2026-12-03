import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const PRESETS_DIR = path.join(ROOT_DIR, 'presets');
const THUMBS_DIR = path.join(ROOT_DIR, 'thumbs');
const VIDEOS_DIR = path.join(ROOT_DIR, 'videos');
const CATALOG_PATH = path.join(ROOT_DIR, 'catalog.json');

const MEDIA_BASE_URL = 'https://cdn.jsdelivr.net/gh/ThaoLinn20/Shell-Drone-Presets@main/';
const THUMB_EXTS = ['.jpg', '.jpeg', '.png', '.webp'];
const VIDEO_EXTS = ['.webm', '.mp4'];

function findAsset(dirPath, slug, exts, urlPrefix) {
  if (!fs.existsSync(dirPath)) return null;
  for (const ext of exts) {
    const candidate = `${slug}${ext}`;
    if (fs.existsSync(path.join(dirPath, candidate))) {
      return `${urlPrefix}/${candidate}`;
    }
  }
  return null;
}

function buildCatalog() {
  if (!fs.existsSync(PRESETS_DIR)) {
    fs.mkdirSync(PRESETS_DIR, { recursive: true });
  }

  const files = fs.readdirSync(PRESETS_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort();

  const presets = [];

  for (const file of files) {
    const filePath = path.join(PRESETS_DIR, file);
    const raw = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(raw);
    const id = data.id || data.slug || path.basename(file, '.json');

    const bannerUrl = findAsset(THUMBS_DIR, id, THUMB_EXTS, 'thumbs') || data.bannerUrl || null;
    const videoUrl = findAsset(VIDEOS_DIR, id, VIDEO_EXTS, 'videos') || data.videoUrl || null;

    presets.push({
      id,
      name: data.name || id,
      category: data.category || 'preset',
      tags: Array.isArray(data.tags) ? data.tags : [],
      summary: data.summary || '',
      author: data.author || 'FDShowCommunity',
      version: data.version || '1.0.0',
      ...(bannerUrl ? { bannerUrl } : {}),
      ...(videoUrl ? { videoUrl } : {}),
      jsonUrl: `presets/${file}`,
      updatedAt: data.updatedAt || new Date().toISOString().slice(0, 10)
    });
  }

  presets.sort((a, b) => a.name.localeCompare(b.name));

  const catalog = {
    version: '1.0.0',
    generatedAt: new Date().toISOString(),
    mediaBaseUrl: MEDIA_BASE_URL,
    presets
  };

  fs.writeFileSync(
    CATALOG_PATH,
    `${JSON.stringify(catalog, null, 2)}\n`,
    'utf8'
  );

  console.log(`Built catalog.json with ${presets.length} preset(s).`);
}

buildCatalog();
