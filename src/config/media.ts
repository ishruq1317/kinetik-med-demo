/** Curated Unsplash photos served as resized WebP (each variant < 200 KB). Swap the ids to rebrand. */
const unsplash = (id: string, w: number, h: number, q = 65) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&crop=entropy&fm=webp&q=${q}`;

function responsive(id: string, ratio: number, widths: number[], q?: number) {
  const h = (w: number) => Math.round(w * ratio);
  return {
    src: unsplash(id, widths[1] ?? widths[0], h(widths[1] ?? widths[0]), q),
    srcset: widths.map((w) => `${unsplash(id, w, h(w), q)} ${w}w`).join(', '),
  };
}

export const heroImage = {
  ...responsive('photo-1649751361457-01d3a696c7e6', 5 / 4, [480, 720, 960]),
  sizes: '(max-width: 1024px) 92vw, 44vw',
  width: 720,
  height: 900,
  alt: { en: 'Sports physician examining an athlete’s knee', de: 'Sportmediziner untersucht das Knie eines Athleten' },
  credit: 'Photo: yury kirillov / Unsplash',
};

export const labImage = {
  ...responsive('photo-1571019614242-c5c5dee9f50b', 10 / 16, [480, 720], 60),
  sizes: '(max-width: 640px) 92vw, 40vw',
  width: 720,
  height: 450,
  alt: { en: 'Therapist guiding a strength exercise in the rehab lab', de: 'Therapeutin begleitet eine Kraftübung im Reha-Labor' },
  credit: 'Photo: Jonathan Borba / Unsplash',
};
