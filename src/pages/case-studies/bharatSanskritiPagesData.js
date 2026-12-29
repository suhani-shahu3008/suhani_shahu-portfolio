/* used by the Development block too, for its live pages. File, name, (two places its Figma pages use), alt, then the slices of the whole page: number and height of the last one; the same for phones */
export const PAGES = [
  ['home', 'Homepage', null, null, 'The whole page Homepage of the live website', [8, 1159], [7, 3862]],
  ['vision', 'Vision', null, null, 'The whole page Vision of the live website', [8, 809], [6, 1049]],
  ['residences', 'Residences', null, null, 'The whole page Residences of the live website', [8, 2431], [6, 3332]],
  ['experiences', 'Experiences', null, null, 'The whole page Experiences of the live website', [12, 2343], [12, 867]],
  ['wellness', 'Wellness', null, null, 'The whole page Wellness of the live website', [9, 2687], [8, 1753]],
]

/* the pictures and cards inside the screens, which put the screen together as it comes in: left, top, width, height in percent, the colour of the page at their top and bottom, 1 = round */
export const PARTS = {
  'sc-temple': [[2.6, 9.4, 44.8, 81.2, '#f5f3ef', '#f0efeb']],
  'sc-map': [[2.7, 24.9, 94.6, 72.4, '#f1ede7', '#f1ebe6', 1]],
  'sc-wisdom': [[2.6, 47.6, 94.8, 49, '#f0ece6', '#eae6e0']],
  'sc-lifestyle': [[2.6, 30.3, 46.1, 32.5, '#f5f3ef', '#f1f0ec'], [51.3, 30.3, 46.1, 32.5, '#f5f3ef', '#eceae6'], [2.6, 65, 46.1, 32.5, '#f4f2ee', '#f0efeb'], [51.3, 65, 46.1, 32.5, '#f0efeb', '#eceae6']],
  'sc-heritage': [[2.6, 31.8, 46, 38.9, '#f5f3ef', '#f0efeb'], [51.3, 31.8, 46, 38.9, '#f5f3ef', '#eae9e5']],
  'fs-north': [[2.7, 19.5, 29.7, 35.9, '#f1ede7', '#f1ede7'], [35.1, 19.5, 29.7, 35.9, '#f1ede7', '#f1ede7'], [67.6, 19.5, 29.7, 35.9, '#f1ede7', '#f1ede7'], [2.7, 59.2, 29.7, 35.9, '#f1ede7', '#f1ede7'], [35.1, 59.2, 29.7, 35.9, '#f1ede7', '#f1ede7'], [67.6, 59.2, 29.7, 35.9, '#f1ede7', '#f1ede7']],
  'sc-ayurveda': [[2.6, 35.7, 94.8, 59.8, '#f1ede7', '#eae6e0']],
  'im-art': [[5.4, 30.9, 28.2, 26.4, '#f0ece6', '#eeebe3'], [35.8, 30.9, 28.2, 26.4, '#f0ece6', '#eeebe5'], [66.2, 30.9, 28.2, 26.4, '#f0ece6', '#eeebe5'], [5.4, 59.2, 28.2, 26.4, '#edeae4', '#eee8e1'], [35.8, 59.2, 28.2, 26.4, '#edeae4', '#eee8e1'], [66.2, 59.2, 28.2, 26.4, '#edeae4', '#eee8e1']],
  'im-digital': [[52.6, 29.9, 41.8, 40.1, '#f0ece6', '#eae6de']],
}

/* From design to development. Residences: every layer as [in the design, on the website], each left, top, width, height in percent of the page width (the second section counted from its own top, 134 and 110.9). 'photo': the picture alone, cropped to its frame on the way */
const D2 = 23.1
export const LAYERS = [
  [[23.6, 14.6, 52.8, 6.2], [28.9, 14.9, 42.4, 5]], [[16.2, 23.9, 67.6, 2.7], [15.4, 23.3, 69.1, 2.7]],
  [[5.56, 31.95, 88.89, 62.5], [12.42, 31.33, 75.17, 40.0], 'photo'],
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => [[5.2 + (i % 3) * 30.35, 98.7 + Math.floor(i / 3) * 7.56, 28.9, 6.3], [12 + (i % 3) * 25.84, 75.5 + Math.floor(i / 3) * 7.64, 24.3, 6.3]]),
  [[22.8, 148.7, 54.6, 6.2], [28, 125.8, 44.1, 5]], [[34.6, 157.8, 30.9, 2.5], [34.4, 134.2, 31.3, 2.5]],
  ...[0, 1, 2].map((i) => [[5 + i * 28.81, 164.4, 28, 37], [5 + i * 28.75, 145.1, 28, 36]]), [[92, 164.4, 3, 37], [91.9, 145.1, 3, 36]],
].map(([d, l, photo]) => [d, l, d[1] > 134 ? D2 : 0, photo])
export const HEADER = [4.4, 1.1, 91.2, 8.6]
/* Experiences: the selected layers of the design, per section */
export const SELECTED = {
  heritage: [[22.8, 15, 54.4, 7.2], [5.5, 31.9, 43.4, 26.8], [51, 31.9, 43.5, 26.8], [5.6, 63.1, 28.2, 9.6], [35.8, 63.1, 28.4, 9.6], [66.2, 63.1, 28.3, 9.6]],
  tourism: [[5.6, 15.4, 37.9, 5], [5.6, 25.4, 40.4, 4.4], ...[0, 1, 2, 3, 4, 5].map((i) => [5.6, 31.9 + i * 6.53, 41.7, 4.9]), [52.7, 14.4, 41.8, 55.6]],
}
