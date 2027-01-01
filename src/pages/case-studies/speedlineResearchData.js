/* Section 03, all from her Figma file. F = Final Case Study page (500:11638), P = Previous Presentation page (2:13275), D = Presentation page (1:28626).
   Interviews F 500:16611, the owner's own words P 2:13993 · comparison F 500:16876 · persona F 500:16373 · empathy map F 500:16578 · insights F 500:16421 · journey F 500:16456
   architecture F 500:13029 and D 2:9312 (the same 46 boxes) · user flow F 500:13031 and D 2:9404 (the same 47 boxes). */

export const FACTS = [
  ['Purpose', 'Find the operational challenges and what a dashboard should make visible.'],
  ['Primary research', 'Interviews with two logistics companies.'],
  ['Secondary research', 'Blue Dart and Delhivery, compared on the same points.'],
]

/* ---------- interview 01 ---------- */
export const CHALLENGES = [['Delivery time optimisation', 48], ['Last-mile delivery', 25], ['Warehousing space', 19], ['Inventory management', 8]]
export const LAST_MILE = [['Delivery staff shortages', 44], ['High delivery cost', 28], ['Traffic congestion', 24], ['Inaccurate addresses', 18]]
export const QUESTIONS = [
  'Do you use automated route planning software, or do you plan routes manually?',
  'How often do you need to adjust routes due to traffic, weather, or last-minute orders?',
  'What factors impact last-mile delivery efficiency the most?',
  'What metrics or insights would you like a logistics or route planner dashboard to provide?',
]

/* ---------- interview 02: questions and answers are word for word ---------- */
export const TALK = [
  ['If you could wave a magic wand and fix one single problem in your daily operations, what would it be and why?', 'If I could fix one problem by swinging a magic wand, it would be the delays from supplier’s end which usually results in consequences being borne by me.'],
  ['If you were to design a ‘perfect dashboard’ for your role, what are the 3-5 most important numbers or visuals you would want to see the moment you log in?', 'The perfect dashboard in my honest opinion, would display personnel/staff management, order confirmation/completion/progress, inventory management, customer feedback and weekly/monthly revenues.'],
  ['Is there anything I haven’t asked that you think is important for me to understand about your business or this industry?', 'It’s crucial that employees feel like a part of the system to function properly …'],
]
export const OBSTACLES = [
  ['Supplier delays', 'Suppliers are not always transparent, and the consequences land on the logistics company.'],
  ['Operational risks', 'A vehicle accident interrupted the service and cost money and resources.'],
  ['Little control upstream', 'Customers expect their delivery on time, wherever the delay began.'],
  ['Staff well-being', 'Keeping people motivated under pressure matters, and is rarely addressed.'],
  ['Closed software', 'Proprietary industry software limits flexibility and integration.'],
]

/* ---------- secondary research ---------- */
export const CARRIERS = [
  { name: 'Blue Dart Express', logo: 'blue-dart', since: 'Founded in 1983', pins: '13,800+', share: 13800 / 18800, rows: [['Position', 'Premium B2B express logistics and air cargo leader'], ['Technology', 'Advanced tracking, proof of delivery and automated hubs'], ['Strength', 'Reliability, its DHL partnership and express air service']] },
  { name: 'Delhivery', logo: 'delhivery', since: 'Founded in 2011', pins: '18,800+', share: 1, rows: [['Position', 'Largest e-commerce logistics player in India'], ['Technology', 'AI and machine learning for arrival times and routes'], ['Strength', 'Scalable, asset-light and driven by technology']] },
]
export const SHARED = [
  ['Route planning', 'Dense cities, remote areas and thousands of delivery points a day.'],
  ['High volumes', 'Shipments surge in sales seasons and with e-commerce demand.'],
  ['The last mile', 'Traffic, wrong addresses and customers who are not available.'],
  ['Workforce', 'Keeping people motivated and consistent at a fast pace.'],
]

/* ---------- Ananya ---------- */
export const PERSONA = [
  ['Goals', 'Follow deliveries in real time, resolve delays quickly, and plan routes and resources better.'],
  ['Needs', 'A real-time tracking dashboard, automated alerts for delays or high-\u2060risk routes, and easy daily and weekly reports.'],
  ['Frustrations', 'No live view of vehicle locations, manual reporting that is slow and error-prone, and delays in supplier coordination.'],
]
export const EMPATHY = [
  ['Says', ['“I need to know where every vehicle is at any moment.”', '“If I had real-time data, I could fix issues faster.”']],
  ['Thinks', ['“There must be a better way to monitor all deliveries in one place.”', '“I wish I could analyze delay trends easily.”']],
  ['Feels', ['Frustrated by the lack of real-\u2060time visibility.', 'Overwhelmed during peak delivery hours.']],
  ['Does', ['Monitors deliveries through calls, WhatsApp groups and spreadsheets.', 'Updates shipment statuses by hand at the end of the day.']],
]
export const INSIGHTS = [
  ['Without live visibility, quick decisions are difficult.', 'Real-time tracking of vehicles and shipments', 'Persona, empathy map'],
  ['Too many numbers at once overload the person reading them.', 'Critical alerts first, with clear priorities', 'Journey, start of day'],
  ['Planning routes and vehicles by hand slows operations down.', 'Support with route optimisation', 'Interview 01, journey'],
  ['Alerts report a problem without saying what to do next.', 'Automated alerts for delays and high-\u2060risk routes', 'Persona'],
  ['Reports at the end of the day are manual and repetitive.', 'Easy daily and weekly reports', 'Persona, empathy map'],
]
export const ROWS = ['What she does', 'Touchpoints', 'Pain point', 'Opportunity']
/* stage, emotion, its height on the line (0 is best; taken from the emotion, not measured), then the four rows */
export const JOURNEY = [
  ['Start of day', 'Overwhelmed', 0.5, 'Logs into the dashboard and reviews KPIs and delivery status', 'Dashboard overview, KPI cards', 'Too many metrics, hard to identify priorities', 'Highlight critical alerts and prioritise KPIs'],
  ['Route & fleet planning', 'Frustrated', 0.72, 'Assigns vehicles and drivers, and plans delivery routes', 'Route planner, fleet management module', 'Manual reassignment is slow', 'AI-based automatic route optimisation'],
  ['Midday monitoring', 'Anxious', 0.56, 'Tracks live shipments and monitors delays', 'Live tracking map, ETA indicators', 'Traffic delays cause customer complaints', 'Automated ETA updates to customers'],
  ['Exception handling', 'Stressed', 1, 'Responds to accidents, failed or delayed deliveries', 'Alerts, notifications, driver communication', 'Slow coordination with drivers', 'Two-way, real-time chat with drivers'],
  ['End of day review', 'Relieved', 0, 'Reviews performance and prepares reports', 'Reports dashboard, analytics view', 'Manual reporting is time-\u2060consuming', 'Automatic daily and weekly reports'],
]

/* ---------- information architecture ---------- */
export const AREAS = [
  ['Onboarding', ['Splash Screen', 'Login Screen', 'Forgot Password', 'OTP Verification', 'Create Your Password', 'Try Another Way', 'Contact Technical Team']],
  ['Dashboard', ['Header Bar', 'KPI Cards', 'Mini Map Widget', 'Shipment Summary Cards', 'Route Efficiency Chart', 'Operational Snapshot', 'Activity Feed', 'Quick Actions']],
  ['Shipment', ['Shipment List Table', 'Map Panel', 'Shipment Details', 'Create / Edit / Delete Shipment', 'Form: add shipment, assign vehicle & driver']],
  ['Tracking', ['Live Fleet Map', 'Route Details Sidebar', 'Alerts Panel', 'Vehicle Summary Bar']],
  ['Maintenance', ['Task Overview', 'Add / Edit / Delete Tasks', 'Metrics: downtime, fleet health index']],
  ['Inbox', ['Messages & Notifications', 'Compose / Reply', 'Filters: Priority / Read / Unread']],
  ['Masters', ['Vehicle Master', 'Warehouse Master', 'User Master', 'Shipment Master']],
  ['Settings', ['Profile: name, email, password', 'Preferences: theme, timezone, alerts', 'System: map provider, data refresh interval']],
]

/* ---------- user flow ---------- */
/* signing in: id, label, [column, row] of 18 columns on a wide screen, [column, row] of 6 on a narrow one */
export const SIGN_IN = [
  ['start', 'Start', [1, 5], [3, 1]], ['splash', 'Splash Screen', [3, 5], [3, 2]], ['login', 'Login', [5, 5], [3, 3]],
  ['forgot', 'Forgot Password', [10, 1], [3, 4]], ['go', 'Continue', [9, 2], [1, 5]], ['another', 'Try another way', [11, 2], [5, 5]],
  ['otp', 'OTP Verification', [9, 3], [1, 7]], ['create', 'Create your Password', [9, 4], [1, 8]],
  ['choose', 'Choose a way to login', [14, 1], [5, 6]], ['go2', 'Continue', [13, 2], [3, 7]], ['other', 'Try other way', [15, 2], [5, 7]], ['team', 'Contact your Technical Team', [17, 2], [5, 8]],
]
/* the modules in their order: id, label, side its screens are on, half row of the module, half row of its first screen (two half rows each), the screens */
export const MODULES = [
  ['dashboard', 'Dashboard', 'r', 7, 1, ['KPI Cards', 'Mini Map', 'Shipment Summary Cards', 'Route Efficiency Chart', 'Operational Snapshot', 'Activity Feed', 'Quick Actions']],
  ['shipments', 'Shipments', 'l', 14, 11, ['Shipment List Table', 'Shipment Details (Timeline)', 'Map Panel (Route Preview)', 'Create / Edit / Delete Shipment']],
  ['tracking', 'Tracking', 'r', 20, 17, ['Live Fleet Map', 'Route Details Sidebar', 'Alerts Panel', 'Vehicle Summary Bar']],
  ['maintenance', 'Maintenance', 'l', 24, 22, ['Task Overview', 'Add / Edit / Delete Tasks', 'Metrics Dashboard']],
  ['inbox', 'Inbox', 'r', 28, 27, ['Notifications', 'Messages / Chat']],
  ['masters', 'Masters', 'l', 32, 29, ['Vehicle Master (CRUD)', 'Warehouse Master (CRUD)', 'User Master (CRUD)', 'Shipment Master (CRUD)']],
  ['settings', 'Settings', 'r', 36, 34, ['Profile', 'Preferences', 'System']],
]
