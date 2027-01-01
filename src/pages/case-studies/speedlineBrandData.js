/* 04 Brand & visual identity: what the SpeedLine Figma file (EEl9GrUxoCXUBv2puFoWvX) documents, in its own names and values.
   Colours: 500:12966 and the local colour styles. Type: the local text styles. Grid: 500:11739 and the layout grids of the two Inbox screens (2:33575, 282:5144). Logo: 500:11679 and the pages of 377:31629. */

/* the mark: the same outline as in the horizontal logo, the dashboard and every mockup (2:5043), at the size and place it has in the construction drawing 500:11718, whose six dashed lines stand around it. That drawing holds an earlier outline with two other corners, so its own path is not used. */
export const MARK = [
  ['M0 195.46L347.51 0L803.61 253.37L810.85 767.35L760.17 810.78L477.82 637.04L231.67 767.35V644.28L470.58 506.74L687.77 622.57V325.76L354.75 130.3L115.83 267.85L0 195.46Z', 616.28, 2403.55, 810.85, 810.78],
  ['M586.42 21.72V159.77L340.27 289.57L115.84 166.5V490.02L448.86 673.24L695.01 535.7L810.85 608.09L456.1 810.78L0 550.17V21.72L57.92 0L333.03 166.5L586.42 21.72Z', 517.07, 2618.58, 810.85, 810.78],
]
export const MARKBOX = '517.07 2403.55 910.06 1025.81'
export const LINES = [[502, 2196, 502, 3680], [1442, 3680, 1442, 2196], [1130, 2270, 288, 2741.9], [788, 2270, 1630, 2741.9], [291, 3083, 1133, 3554.9], [1623, 3093, 781, 3564.9]]

/* The palette as hexagons, the shape of the mark: name in the file, value, text colour on it, what it does in the dashboard, then its place in the comb (column, row) on wide screens and on phones. Rows: primary, secondary, accents, and under each accent its own tint. The first one stands beside the comb. */
export const PALETTE = [
  ['Primary 1', '#1E5DFF', '#fff', 'Logo, links and charts'],
  ['Primary 2', '#2E6BBF', '#fff', 'Main buttons', [0.5, 0], [0, 0]],
  ['Primary 3', '#E3E3E1', '#0b0d11', '', [1.5, 0], [1, 0]],
  ['Primary 4', '#F2F3F5', '#0b0d11', '', [2.5, 0], [2, 0]],
  ['Secondary 2', '#1C1C1C', '#fff', '', [0, 1], [0.5, 1]],
  ['Secondary 3', '#000000', '#fff', '', [1, 1], [1.5, 1]],
  ['Secondary 1', '#FFFFFF', '#0b0d11', '', [2, 1], [2.5, 1]],
  ['Caption', '#999999', '#0b0d11', '', [3, 1], [0, 2]],
  ['Accent 1', '#D94A4A', '#0b0d11', 'Delayed', [0.5, 2], [0.5, 3]],
  ['Accent 2', '#F28C38', '#0b0d11', 'In transit', [1.5, 2], [1.5, 3]],
  ['Accent 3', '#3FAE6F', '#0b0d11', 'Delivered', [2.5, 2], [2.5, 3]],
  ['Accent 4', '#EAF0F8', '#0b0d11', '', [3.5, 2], [1, 2]],
  ['1.1', '#FBECEC', '#0b0d11', '', [0, 3], [0, 4]],
  ['2.1', '#FDF3EB', '#0b0d11', '', [1, 3], [1, 4]],
  ['3.1', '#EBF6F0', '#0b0d11', '', [2, 3], [2, 4]],
  ['Gradient', '#FFFFFF to #D6E2FD', '#0b0d11', '', [3, 3], [2, 2]],
]

/* frame width, height of the picture, columns, gutter, margin, then the lines of the specification */
export const GRIDS = [
  { id: 'inbox', name: 'Desktop', w: 1728, h: 1117, n: 12, gutter: 24, margin: 28, frame: '1728 × 1117', files: [1000, 2100], sizes: '(max-width: 900px) 92vw, 74vw', alt: 'The Inbox of the SpeedLine dashboard on desktop: navigation on the left, the list of messages and the open message beside it' },
  { id: 'inbox-m', name: 'Mobile', w: 440, h: 964, n: 5, gutter: 12, margin: 20, frame: '440 × 956', files: [560, 880], sizes: '(max-width: 900px) 56vw, 20vw', alt: 'The same Inbox on mobile: the search field and the list across the full width, the navigation at the bottom' },
]

export const BOARD = [
  ['Vehicles', 'Two container ships and a truck'],
  ['Roads', 'A bridge, a motorway sign and a route map'],
  ['Cargo', 'Stacked containers and cartons'],
]

/* the three ideas that were taken further, and where each one is on the two notebook pages: page, centre and radii of the ring, in the pixels of the scan */
export const IDEAS = [
  { n: 1, name: 'Truck', page: 1, ring: [517, 350, 146, 76], file: 'dir-truck', w: 277, h: 103 },
  { n: 2, name: 'Hexagon', page: 2, ring: [451, 523, 72, 84], chosen: true },
  { n: 3, name: 'Letter S', page: 1, ring: [541, 762, 92, 82], file: 'dir-s', w: 133, h: 136 },
]
