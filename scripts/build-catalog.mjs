import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const PRESETS_DIR = path.join(ROOT_DIR, 'presets');
const CATALOG_PATH = path.join(ROOT_DIR, 'catalog.json');

const MEDIA_BASE_URL = 'https://raw.githubusercontent.com/ThaoLinn20/Shell-Drone-Presets/main/';
const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp'];
const VIDEO_EXTENSIONS = ['.webm', '.mp4'];

function findBundleFiles(bundleDir, slug) {
  const entries = fs.readdirSync(bundleDir);
  let jsonFile = null;
  let bannerFile = null;
  let videoFile = null;

  // 1. Priority: files matching slug
  for (const file of entries) {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, ext);
    if (base === slug) {
      if (ext === '.json' && !jsonFile) jsonFile = file;
      else if (IMAGE_EXTENSIONS.includes(ext) && !bannerFile) bannerFile = file;
      else if (VIDEO_EXTENSIONS.includes(ext) && !videoFile) videoFile = file;
    }
  }

  // 2. Fallback: standard names (preset.json, banner.*, preview.*)
  for (const file of entries) {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, ext).toLowerCase();
    if (!jsonFile && (base === 'preset' || ext === '.json')) {
      jsonFile = file;
    }
    if (!bannerFile && (base === 'banner' || base === 'thumbnail' || IMAGE_EXTENSIONS.includes(ext))) {
      bannerFile = file;
    }
    if (!videoFile && (base === 'preview' || base === 'video' || VIDEO_EXTENSIONS.includes(ext))) {
      videoFile = file;
    }
  }

  return {
    jsonFile,
    bannerFile,
    videoFile
  };
}

function buildCatalog() {
  if (!fs.existsSync(PRESETS_DIR)) {
    fs.mkdirSync(PRESETS_DIR, { recursive: true });
  }

  const entries = fs.readdirSync(
    PRESETS_DIR,
    { withFileTypes: true }
  );

  const presets = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const slug = entry.name;
    const bundleDir = path.join(PRESETS_DIR, slug);
    const {
      jsonFile,
      bannerFile,
      videoFile
    } = findBundleFiles(bundleDir, slug);

    if (!jsonFile) continue;

    const raw = fs.readFileSync(
      path.join(bundleDir, jsonFile),
      'utf8'
    );
    const data = JSON.parse(raw);
    const id = data.id || data.slug || slug;

    presets.push({
      id,
      slug,
      name: data.name || id,
      category: data.category || 'preset',
      tags: Array.isArray(data.tags) ? data.tags : [],
      summary: data.summary || '',
      author: data.author || 'FDShowCommunity',
      version: data.version || '1.0.0',
      ...(bannerFile ? { bannerUrl: `presets/${slug}/${bannerFile}` } : {}),
      ...(videoFile ? { videoUrl: `presets/${slug}/${videoFile}` } : {}),
      jsonUrl: `presets/${slug}/${jsonFile}`,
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

  console.log(`Built catalog.json with ${presets.length} preset bundle(s).`);
}

buildCatalog();
