import {staticFile} from 'remotion';

export const art = (name) => staticFile('art/' + name);
const faces = {
  Score: 'score-digits.ttf',
  Song: 'song0.woff2', Caption: 'caption0.woff2', Heavy: 'heavy0.woff2', SerifItalic: 'serif0.woff2',
  Condensed: 'condensed1.woff2', CondensedItalic: 'condensed0.woff2',
};
const photos = ['paper.jpg', 'host-cut.jpg', ...[
  'score-left-hand', 'score-right-hand', 'steel-gear', 'left-palm', 'right-palm', 'low-left', 'low-right', 'high-left', 'high-right',
].map((name) => name + '.webp')];

let ready;
export function prepareArtwork() {
  ready ??= Promise.all([
    ...Object.entries(faces).map(async ([family, file]) => {
      const font = await new FontFace(family, 'url("' + art(file) + '")').load();
      document.fonts.add(font);
    }),
    ...photos.map(async (name) => {
      const image = new Image();
      image.src = art(name);
      await image.decode();
    }),
  ]);
  return ready;
}
