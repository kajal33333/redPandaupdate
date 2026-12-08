import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const routes = [
  {
    route: '/',
    title: 'Red Panda Outpost | Eco Stay & Red Panda Tours in Singalila',
    description:
      'Red Panda Outpost is an intimate wilderness homestay in Jaubari near Singalila National Park — your gateway to red panda tours in the Eastern Himalayas.',
    keywords: 'Red Panda Outpost, Singalila Homestay, Red Panda Tours',
    canonical: 'https://www.redpandaoutpost.com/',
  },
  {
    route: '/accommodation-at-red-panda',
    title: 'Accommodation at Red Panda Outpost | Singalila Homestay',
    description:
      'Red Panda Outpost has six thoughtfully designed rooms, each with an attached bathroom, & remains true to its origins, modest yet inviting, intimate yet unpretentious.',
    keywords: 'Red Panda Outpost, Accommodation at Red Panda',
    canonical: 'https://www.redpandaoutpost.com/accommodation-at-red-panda',
  },
  {
    route: '/singalila-national-park',
    title: 'Singalila National Park | Red Panda Outpost',
    description:
      'Explore Singalila National Park in the Eastern Himalayas with Red Panda Outpost, home to red pandas, rich wildlife and stunning Himalayan views.',
    keywords: 'Singalila National Park, Red Panda Outpost, Singalila Trek',
    canonical: 'https://www.redpandaoutpost.com/singalila-national-park',
  },
  {
    route: '/red-panda-expedition',
    title: 'Red Panda Expedition in Singalila | Red Panda Outpost',
    description:
      'Join a guided Red Panda Expedition in Singalila National Park with Red Panda Outpost and experience the Eastern Himalayas up close.',
    keywords: 'Red Panda Expedition, Red Panda Tours, Red Panda Outpost',
    canonical: 'https://www.redpandaoutpost.com/red-panda-expedition',
  },
  {
    route: '/contact',
    title: 'Contact Red Panda Outpost | Book Your Expedition',
    description:
      'Get in touch with Red Panda Outpost to book your Red Panda Expedition in Singalila.',
    keywords: 'Red Panda Outpost, Contact Us for Bespoke Red Panda Tours & Stays',
    canonical: 'https://www.redpandaoutpost.com/contact-us',
  },
  {
    route: '/contact-us',
    title: 'Contact Red Panda Outpost | Book Your Expedition',
    description:
      'Get in touch with Red Panda Outpost to book your Red Panda Expedition in Singalila.',
    keywords: 'Red Panda Outpost, Contact Us for Bespoke Red Panda Tours & Stays',
    canonical: 'https://www.redpandaoutpost.com/contact-us',
  },
  {
    route: '/sustainability',
    title: 'Sustainability & Ecotourism at Red Panda Outpost',
    description:
      'Red Panda Outpost is a sustainability travel initiative supporting up to 15 local families in an extremely remote area.',
    keywords: 'Red Panda Outpost',
    canonical: 'https://www.redpandaoutpost.com/sustainability',
  },
  {
    route: '/gallery',
    title: 'Gallery | Red Panda Outpost',
    description:
      'Explore the gallery of Red Panda Outpost, featuring wildlife, nature, accommodation and experiences in Singalila.',
    keywords: 'Red Panda Outpost Gallery, Singalila Wildlife Gallery',
    canonical: 'https://www.redpandaoutpost.com/gallery',
  },
  {
    route: '/how-to-reach',
    title: 'How to Reach Red Panda Outpost | Singalila',
    description:
      'Find out how to reach Red Panda Outpost in Jaubari near Singalila National Park.',
    keywords: 'How to Reach Red Panda Outpost, Jaubari Travel Guide',
    canonical: 'https://www.redpandaoutpost.com/how-to-reach',
  },
];

function upsertMeta(html, name, content) {
  const escaped = content.replace(/"/g, '&quot;');
  const tag = `<meta name="${name}" content="${escaped}" />`;
  const regex = new RegExp(`<meta\\s+name=["']${name}["'][^>]*>`, 'i');
  return regex.test(html)
    ? html.replace(regex, tag)
    : html.replace('</head>', `  ${tag}\n</head>`);
}

function upsertCanonical(html, href) {
  const tag = `<link rel="canonical" href="${href}" />`;
  const regex = /<link\s+rel=["']canonical["'][^>]*>/i;
  return regex.test(html)
    ? html.replace(regex, tag)
    : html.replace('</head>', `  ${tag}\n</head>`);
}

for (const item of routes) {
  let html = templateHtml.replace(
    /<title>.*?<\/title>/i,
    `<title>${item.title}</title>`
  );
  html = upsertMeta(html, 'description', item.description);
  if (item.keywords) {
    html = upsertMeta(html, 'keywords', item.keywords);
  }
  html = upsertCanonical(html, item.canonical);

  if (item.route === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
  } else {
    const cleanRoute = item.route.replace(/^\//, '');
    fs.writeFileSync(path.join(distDir, `${cleanRoute}.html`), html, 'utf-8');
    const outDir = path.join(distDir, cleanRoute);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }
}

console.log('Static meta HTML generated for routes:', routes.map((r) => r.route));