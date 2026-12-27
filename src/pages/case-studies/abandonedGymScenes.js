/* Where the camera goes over each drawing: it opens on the drawing, zooms in twice, and ends on the whole sheet.
   Views are in the drawing's own coordinates: [x, y, width, height]. box = the drawing, start = the view it opens with.
   steps = [view, groups that come in, length]. The groups are written on the elements themselves (data-b, in /plans);
   `come` are the ones that already come in while the drawing is on its way up. `small` holds the views for phones, in the same order. */
export const SCENES = {
  zoning: {
    box: [31, 112, 2304, 1405], start: [371, 112, 1660, 1170], come: ['a', 1],
    steps: [[[371, 112, 1660, 1170], [2, 3], 0.8], [[70, 170, 960, 480], [4], 1], [[1170, 266, 1170, 880], [5], 1], [[31, 112, 2304, 1405], [6], 0.8]],
    small: [[430, 130, 1540, 1140], [430, 130, 1540, 1140], [78, 200, 520, 550], [1800, 560, 530, 590], [31, 112, 2304, 1405]],
  },
  ergonomics: {
    box: [26, 153, 2340, 1355], start: [26, 153, 2340, 1355], come: ['a'],
    steps: [[[1066, 150, 1300, 700], [1], 1], [[58, 195, 1618, 850], [2, 3], 1], [[26, 153, 2340, 1355], [4, 5], 0.8]],
    small: [[26, 153, 1010, 880], [1080, 190, 620, 650], [60, 480, 660, 580], [26, 153, 2340, 1355]],
  },
  interior: {
    box: [33, 159, 2305, 1276], start: [440, 130, 1640, 1180], come: ['a'],
    steps: [[[90, 280, 1180, 640], [1], 1], [[960, 520, 1380, 740], [2, 3], 1], [[33, 159, 2305, 1276], [4], 0.8]],
    small: [[480, 150, 1540, 1160], [90, 290, 620, 640], [1050, 600, 760, 720], [33, 159, 2305, 1276]],
  },
  section: {
    box: [77, 132, 2289, 1393], start: [118, 200, 1621, 660], come: ['a', 1],
    steps: [[[1225, 250, 1080, 560], [2], 1], [[84, 885, 1430, 625], [3], 1], [[77, 132, 2289, 1393], [4], 0.8]],
    small: [[230, 200, 1540, 700], [1640, 260, 640, 600], [260, 890, 700, 620], [77, 132, 2289, 1393]],
  },
  exterior: {
    box: [78, 154, 2288, 1371], start: [90, 300, 1670, 600], come: ['a', 1],
    steps: [[[1200, 300, 1040, 560], [2], 1], [[84, 985, 1270, 535], [3, 4], 1], [[78, 154, 2288, 1371], [5], 0.8]],
    small: [[90, 280, 1660, 660], [1640, 320, 610, 560], [84, 1040, 960, 470], [78, 154, 2288, 1371]],
  },
}
