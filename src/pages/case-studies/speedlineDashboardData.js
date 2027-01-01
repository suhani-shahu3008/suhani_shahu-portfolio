/* 07 Dashboard design. Every position and number is read from the Figma file "Uedp-5 Implementation Design"; a screen is 1728 by 1117. [x, y, width, height] */
export const FIGMA = 'https://www.figma.com/design/FunMNjylFI2AFxbXOH6Yo9/Uedp-5-Implementation-Design'
export const SCREENS = [['Login', 'login'], ['Dashboard', 'light'], ['Dark mode', 'dark'], ['Shipments', 'ship'], ['Vehicle Master', 'fleet']]

export const REGIONS = [
  ['Whole screen', [0, 0, 1728, 1117], 'The numbers come first, then the trends and the map, then the delays and the next deliveries.'],
  ['Header', [26, 26, 1676, 112], 'Logo, greeting, date, notifications and the profile of the route planner.'],
  ['Navigation', [26, 148, 142, 942], 'Six sections as icons, the current one in blue. Light and dark mode stand apart at the bottom.'],
  ['Summary cards', [166, 148, 1536, 165], 'Active shipments, on-time delivery, delayed routes and fleet utilisation, each with its change from last month.'],
  ['Trends', [166, 305, 766, 374], 'Deliveries over six months next to the share of vehicles in use.'],
  ['Live map', [927, 305, 775, 374], 'The route of the fleet on a street map, with two zoom buttons.'],
  ['Delays', [166, 671, 938, 419], 'The reasons for a delay next to the zones where it happens.'],
  ['Deliveries', [1100, 671, 602, 419], 'Four shipments with customer, city, arrival time and a status tag.'],
]

/* what the same layer looks like in both modes */
export const PAIRS = [
  ['Page', '#F5F5F5', '#262626'], ['Cards', '#FFFFFF', '#000000'], ['Text', '#171717', '#FAFAFA'], ['Quiet text', '#A3A3A3', '#737373'], ['Chart grid', '#E5E7EB', '#4B5563'],
  ['Accent', '#1D4ED8', '#2563EB'], ['Positive', '#22C55E', '#4ADE80'], ['Warning', '#F97316', '#FB923C'], ['Error', '#DC2626', '#EF4444'], ['Icon field', '#EFF6FF', '#172554'],
]

/* notes next to the delivery panel: where the part stands in the picture, in percent of its height */
export const PANEL = [
  [7.9, 'Tabs', 'Five tabs sort the shipments: all, in transit, delivered, delayed and failed.'],
  [30, 'Selected shipment', 'A select field names the shipment that the map and the panel show.'],
  [53, 'Progress', 'Number, route, status tag, a bar at 60% and the expected arrival.'],
  [86.5, 'Driver and vehicle', 'Who drives and in which truck, with a button to call.'],
]

const N1 = [36, 158, 122, 624], N2 = [36, 856, 122, 224], M1 = [36, 144, 122, 624], M2 = [36, 868, 122, 224], row = (y) => [1599, y, 50, 22], tag = (y) => [1226, y, 50, 22]
/* name in the library, its picture in the library, what is set on the screens, where it stands */
export const REUSE = [
  ['Header', 'header', 'One component with a greeting on the Dashboard, and a page title and search on the other two.', { light: [[40, 38, 1648, 88]], ship: [[40, 24, 1648, 88]], fleet: [[40, 24, 1648, 88]] }],
  ['Side Navigation Bar', 'navc', 'The collapsed version, used twice on a screen: once for the sections and once for the two modes.', { light: [N1, N2], ship: [M1, M2], fleet: [M1, M2] }],
  ['Cards', 'card-1', 'Four types, Card 1 to Card 4, in one row with the same size.', { light: [[176, 158, 367, 145], [559, 158, 367, 145], [942, 158, 367, 145], [1325, 158, 367, 145]] }],
  ['Input field', 'in-f-default', 'Filled on the login form, outlined as the shipment select.', { login: [[992, 259, 680, 119], [992, 426, 680, 134]], ship: [[990, 302, 680, 134]] }],
  ['Button', 'btn-pc', 'A primary capsule on the login form, rectangles in the toolbar of the vehicle list.', { login: [[1094, 708, 532, 54]], fleet: [[1084, 178, 181, 53], [1281, 178, 154, 53], [1451, 178, 201, 53]] }],
  ['Status Tag', 'st', 'The same mark for the state of a delivery, a shipment and a vehicle.', { light: [row(765), row(846), row(928), row(1009)], ship: [[1614, 498, 50, 22]], fleet: [tag(370), tag(499), tag(628), tag(757), tag(886)] }],
  ['Search bar', 'se-default', 'Inside the header, with the name of the page in its placeholder.', { ship: [[657, 24, 644, 88]], fleet: [[657, 24, 644, 88]] }],
  ['Profile Avatar', 'profile', 'Picture, name and role, at the same end of every header.', { light: [[1321, 38, 367, 88]], ship: [[1321, 24, 367, 88]], fleet: [[1321, 24, 367, 88]] }],
]
export const MAP = [['Login', 'login'], ['Dashboard', 'light'], ['Shipments', 'ship'], ['Vehicle Master', 'fleet']]

/* the Dashboard frame without its content: the boxes, and the gaps between them */
export const BOXES = [['Header', 40, 38, 1648, 88], ['Side Navigation Bar', 36, 158, 122, 624], ['', 36, 856, 122, 224],
  ['Cards', 176, 158, 367, 145], ['Cards', 559, 158, 367, 145], ['Cards', 942, 158, 367, 145], ['Cards', 1325, 158, 367, 145],
  ['Delivery trends card', 176, 315, 402, 354], ['Fleet Status card', 593, 315, 330, 354], ['Live Fleet Overview card', 937, 315, 755, 354],
  ['Delay Reasons card', 176, 681, 400, 399], ['Top Delayed Zones card', 592, 681, 502, 399], ['Upcoming Deliveries card', 1110, 681, 582, 399]]
export const GAPS = [['32', 36, 126, 1656, 32, 'x'], ['12', 176, 303, 1516, 12, 'x'], ['12', 176, 669, 1516, 12, 'x'], ['16', 543, 158, 16, 145, 'y'], ['16', 926, 158, 16, 145, 'y'], ['16', 1309, 158, 16, 145, 'y'], ['16', 576, 681, 16, 399, 'y'], ['16', 1094, 681, 16, 399, 'y']]

export const DECISIONS = [
  ['Information hierarchy', 'The most general numbers stand at the top of the Dashboard. Every row below adds detail, down to single shipments.'],
  ['Operational data', 'Shipments puts the map next to one delivery. Vehicle Master is a plain table with seven columns, because there the task is to compare.'],
  ['Consistency', 'Header and side menu keep their size and order on the Dashboard, Shipments and Vehicle Master.'],
  ['Reused components', 'Status Tag, Button and Input field return with other content, so a part that was learnt once is known on the next screen.'],
  ['Light and dark', 'Dark mode changes colours and nothing else. Every chart and button is where it was in the light mode.'],
  ['Structured layouts', 'The inner screens share one frame, 1728 by 1117 pixels, with 36 pixels of margin at both sides.'],
]
