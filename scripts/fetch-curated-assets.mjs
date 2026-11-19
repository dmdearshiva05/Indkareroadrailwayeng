import fs from 'fs';
import path from 'path';

// Curated high-resolution infrastructure images from Unsplash (free commercial use license)
const ASSETS = [
  // Hero
  {
    path: 'public/images/hero/hero-desktop.webp',
    url: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1920&q=80',
    title: 'Highway Expressway at Dusk',
  },
  {
    path: 'public/images/hero/hero-mobile.webp',
    url: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80',
    title: 'Highway Infrastructure Mobile',
  },
  // Categories
  {
    path: 'public/images/categories/road-studs.webp',
    url: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=800&q=80',
    title: 'Road Surface & Studs',
  },
  {
    path: 'public/images/categories/median-markers.webp',
    url: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=800&q=80',
    title: 'Highway Divider Median',
  },
  {
    path: 'public/images/categories/high-mast-lights.webp',
    url: 'https://images.unsplash.com/photo-1508873696983-2df5703bc220?auto=format&fit=crop&w=800&q=80',
    title: 'High Mast Lighting Towers',
  },
  {
    path: 'public/images/categories/metal-beam-crash-barriers.webp',
    url: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80',
    title: 'Highway Crash Barrier Corridor',
  },
  {
    path: 'public/images/categories/post-and-guard-rails.webp',
    url: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=800&q=80',
    title: 'Guard Rails and Posts',
  },
  {
    path: 'public/images/categories/solar-blinkers.webp',
    url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    title: 'Solar Warning Signal Panel',
  },
  {
    path: 'public/images/categories/solar-lights.webp',
    url: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
    title: 'Solar Street Lights Roadway',
  },
  {
    path: 'public/images/categories/other-safety-products.webp',
    url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
    title: 'Road & Rail Warning Equipment',
  },
  // Industries
  {
    path: 'public/images/industries/national-highways.webp',
    url: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=80',
    title: 'National Highway Corridor',
  },
  {
    path: 'public/images/industries/indian-railways.webp',
    url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    title: 'Railway Tracks and Signaling',
  },
  {
    path: 'public/images/industries/metro-infrastructure.webp',
    url: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=1200&q=80',
    title: 'Elevated Metro Rail Corridor',
  },
  {
    path: 'public/images/industries/infrastructure-contractors.webp',
    url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186156f?auto=format&fit=crop&w=1200&q=80',
    title: 'Highway Construction Contractors',
  },
  {
    path: 'public/images/industries/smart-cities.webp',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    title: 'Smart City Urban Infrastructure',
  },
  // About & Facilities
  {
    path: 'public/images/about/manufacturing-facility.webp',
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    title: 'Indkare Manufacturing Facility',
  },
  {
    path: 'public/images/about/testing-lab.webp',
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    title: 'Photometric & Quality Testing Lab',
  },
  // Social OG Share Image
  {
    path: 'public/images/indkare-og-banner.webp',
    url: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&h=630&q=85',
    title: 'Indkare OG Social Banner',
  },
];

// Product Images Mapping
const PRODUCT_IMAGES = [
  'solar-stud-main',
  'solar-stud-closeup',
  'solar-stud-installed',
  'solar-stud-packaging',
  'solar-stud-shank-main',
  'solar-stud-shank-closeup',
  'cat-eye-main',
  'cat-eye-closeup',
  'cat-eye-installed',
  'aluminium-stud-main',
  'aluminium-stud-closeup',
  'plastic-stud-main',
  'median-stud-main',
  'trapezoidal-marker-main',
  'trapezoidal-marker-closeup',
  'trapezoidal-marker-installed',
  'flexible-delineator-main',
  'flexible-delineator-closeup',
  'high-mast-16m-main',
  'high-mast-16m-closeup',
  'high-mast-installed',
  'high-mast-30m-main',
  'high-mast-30m-closeup',
  'w-beam-main',
  'w-beam-closeup',
  'w-beam-installed',
  'w-beam-packaging',
  'thrie-beam-main',
  'thrie-beam-closeup',
  'c-post-main',
  'c-post-closeup',
  'bridge-rail-main',
  'bridge-rail-closeup',
  'blinker-300mm-main',
  'blinker-300mm-closeup',
  'blinker-installed',
  'blinker-400mm-main',
  'blinker-400mm-closeup',
  'solar-street-light-main',
  'solar-street-light-closeup',
  'solar-street-light-installed',
  'solar-garden-light-main',
  'solar-flasher-main',
  'rail-sign-main',
  'spring-post-main',
  'speed-bump-main',
  'speed-bump-closeup',
  'speed-bump-installed',
];

// Cities (12 hubs)
const CITIES = [
  'hyderabad',
  'chennai',
  'bangalore',
  'mumbai',
  'pune',
  'delhi-ncr',
  'kolkata',
  'ahmedabad',
  'karnataka',
  'telangana',
  'tamil-nadu',
  'maharashtra',
];

async function downloadFile(url, destPath) {
  try {
    const dir = path.dirname(destPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const arrayBuffer = await res.arrayBuffer();
    fs.writeFileSync(destPath, Buffer.from(arrayBuffer));
    console.log(`Saved: ${destPath} (${Math.round(arrayBuffer.byteLength / 1024)} KB)`);
  } catch (err) {
    console.error(`Error downloading ${destPath}:`, err.message);
  }
}

async function main() {
  console.log('Downloading curated licensed infrastructure assets...');
  
  // Download Core Assets
  for (const item of ASSETS) {
    await downloadFile(item.url, item.path);
  }

  // Base product image pool
  const productUrlPool = [
    'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1508873696983-2df5703bc220?auto=format&fit=crop&w=600&q=80',
  ];

  for (let i = 0; i < PRODUCT_IMAGES.length; i++) {
    const name = PRODUCT_IMAGES[i];
    const url = productUrlPool[i % productUrlPool.length];
    const dest = `public/images/products/${name}.webp`;
    await downloadFile(url, dest);
  }

  // City assets
  const cityUrlPool = [
    'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=800&q=80',
  ];

  for (let i = 0; i < CITIES.length; i++) {
    const slug = CITIES[i];
    const url = cityUrlPool[i % cityUrlPool.length];
    const dest = `public/images/cities/${slug}.webp`;
    await downloadFile(url, dest);
  }

  // Blog and Project sample assets
  for (let i = 1; i <= 4; i++) {
    await downloadFile(
      'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80',
      `public/images/blog/blog-${i}.webp`
    );
    await downloadFile(
      'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=800&q=80',
      `public/images/projects/project-${i}.webp`
    );
  }

  console.log('Finished downloading all curated assets!');
}

main();
