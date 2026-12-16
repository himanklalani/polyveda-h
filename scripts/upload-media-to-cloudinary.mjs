import { v2 as cloudinary } from 'cloudinary';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const SRC_DIR = path.resolve(process.cwd(), 'src');

// Content images & videos used in src/ (excluding og-image.jpg, icon.png, and tiny SVGs)
const MEDIA_FILES = [
  { local: '/notbad.mp4', type: 'video', publicId: 'polyveda/videos/hero-reel' },
  {
    local: '/Products_appearing_one_by_one_202606301200.mp4',
    type: 'video',
    publicId: 'polyveda/videos/showreel',
  },
  { local: '/hero-masterpiece.jpg', type: 'image', publicId: 'polyveda/hero-masterpiece' },
  { local: '/polyveda_facility.jpg', type: 'image', publicId: 'polyveda/polyveda-facility' },
  { local: '/footer-diorama.jpg', type: 'image', publicId: 'polyveda/footer-diorama' },
  { local: '/bento/problem-cost.png', type: 'image', publicId: 'polyveda/bento/problem-cost' },
  { local: '/bento/problem-stack.png', type: 'image', publicId: 'polyveda/bento/problem-stack' },
  { local: '/bento/problem-water.png', type: 'image', publicId: 'polyveda/bento/problem-water' },
  { local: '/bento/problem-fold.png', type: 'image', publicId: 'polyveda/bento/problem-fold' },
  { local: '/bento/problem-dust.png', type: 'image', publicId: 'polyveda/bento/problem-dust' },
  { local: '/bento/problem-recycle.png', type: 'image', publicId: 'polyveda/bento/problem-recycle' },
  {
    local: '/capabilities/design_prototyping.jpg',
    type: 'image',
    publicId: 'polyveda/capabilities/design-prototyping',
  },
  {
    local: '/capabilities/custom_die_cutting.jpg',
    type: 'image',
    publicId: 'polyveda/capabilities/custom-die-cutting',
  },
  {
    local: '/capabilities/ultrasonic_welding.jpg',
    type: 'image',
    publicId: 'polyveda/capabilities/heat-welding',
  },
  {
    local: '/capabilities/screen_digital_printing.jpg',
    type: 'image',
    publicId: 'polyveda/capabilities/screen-digital-printing',
  },
  { local: '/industries/automotive.jpg', type: 'image', publicId: 'polyveda/industries/automotive' },
  { local: '/industries/ecommerce.jpg', type: 'image', publicId: 'polyveda/industries/ecommerce' },
  { local: '/industries/healthcare.jpg', type: 'image', publicId: 'polyveda/industries/healthcare' },
  {
    local: '/industries/construction.jpg',
    type: 'image',
    publicId: 'polyveda/industries/construction',
  },
  { local: '/products/prod-box.png', type: 'image', publicId: 'polyveda/products/prod-box' },
  { local: '/products/prod-tray.png', type: 'image', publicId: 'polyveda/products/prod-tray' },
  { local: '/products/prod-crate.png', type: 'image', publicId: 'polyveda/products/prod-crate' },
  {
    local: '/products/prod-floor-sheet.png',
    type: 'image',
    publicId: 'polyveda/products/prod-floor-sheet',
  },
  { local: '/products/prod-display.png', type: 'image', publicId: 'polyveda/products/prod-display' },
  { local: '/products/pp_trays.png', type: 'image', publicId: 'polyveda/products/pp-trays' },
  { local: '/products/pp_trunks.png', type: 'image', publicId: 'polyveda/products/pp-trunks' },
];

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else if (/\.(ts|tsx|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

async function main() {
  if (!process.env.CLOUDINARY_URL) {
    console.error('Missing CLOUDINARY_URL environment variable.');
    process.exit(1);
  }

  const shouldApply = process.argv.includes('--apply');
  const mapping = {};

  for (const item of MEDIA_FILES) {
    const absPath = path.join(PUBLIC_DIR, item.local.replace(/^\//, ''));
    if (!fs.existsSync(absPath)) {
      console.warn(`SKIP missing file: ${item.local}`);
      continue;
    }

    process.stdout.write(`Uploading ${item.local} (${item.type})... `);
    const result =
      item.type === 'video'
        ? await cloudinary.uploader.upload(absPath, {
            resource_type: 'video',
            public_id: item.publicId,
            overwrite: true,
            chunk_size: 6_000_000,
          })
        : await cloudinary.uploader.upload(absPath, {
            resource_type: 'image',
            public_id: item.publicId,
            overwrite: true,
          });

    const transform = item.type === 'video' ? 'f_auto,q_auto:good,vc_auto' : 'f_auto,q_auto';
    const optimizedUrl = result.secure_url.replace('/upload/', `/upload/${transform}/`);
    mapping[item.local] = optimizedUrl;
    console.log(`OK -> ${optimizedUrl}`);
  }

  const mapOutPath = path.resolve(process.cwd(), 'scripts/cloudinary-media-map.json');
  fs.writeFileSync(mapOutPath, JSON.stringify(mapping, null, 2) + '\n');
  console.log(`\nSaved mapping to ${mapOutPath}`);

  if (shouldApply) {
    const files = walkFiles(SRC_DIR);
    let updatedCount = 0;
    for (const file of files) {
      let content = fs.readFileSync(file, 'utf8');
      let changed = false;
      for (const [localPath, cloudUrl] of Object.entries(mapping)) {
        const singleQuoted = `'${localPath}'`;
        const doubleQuoted = `"${localPath}"`;
        if (content.includes(singleQuoted)) {
          content = content.split(singleQuoted).join(`'${cloudUrl}'`);
          changed = true;
        }
        if (content.includes(doubleQuoted)) {
          content = content.split(doubleQuoted).join(`"${cloudUrl}"`);
          changed = true;
        }
      }
      if (changed) {
        fs.writeFileSync(file, content);
        updatedCount++;
        console.log(`Updated ${path.relative(process.cwd(), file)}`);
      }
    }
    console.log(`\nUpdated ${updatedCount} source files with Cloudinary URLs.`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
