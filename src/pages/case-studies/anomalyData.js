/* The Anomaly Observatory: all verified project content (assignment PDF, UEDP-5 Assignment 4).
   Kept here while the page is rebuilt one section at a time. */

export const A = '/case-studies/the-anomaly-observatory'
export const img = (n) => `${A}/img/${n}.webp`
export const brand = (n) => `${A}/brand/${n}.svg`

export const PROTOTYPE = 'https://www.figma.com/proto/TfRoXIYFC4eblTknjWA6gL/Uedp-5-Assignment-4?node-id=232-2495&page-id=230%3A2481&starting-point-node-id=232%3A2495&scaling=scale-down-width'
export const PROTO_EMBED = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(PROTOTYPE)}`
export const BEHANCE = 'https://www.behance.net/gallery/258268997/The-Anomaly-Observatory'
export const NEXT = {
  slug: 'the-abandoned-gym-after-the-flood',
  title: 'The Abandoned Gym: After the Flood',
  desc: 'A once-active fitness space left abandoned after a devastating flood, built as a cinematic horror environment you can walk through in VR.',
  image: '/case-studies/the-abandoned-gym-after-the-flood.webp',
}

/* ---------- 02 overview (PDF p04, p05, p15, p16, p18, p31, p32) ---------- */
export const CASES = [
  ['Time / Temporal Anomalies', 'Time travel · Different timelines · Time paradoxes · Time dilation', true],
  ['Space & Cosmic Mysteries', 'Wormholes · White holes · Black holes · Unknown cosmic phenomena / difficult-to-understand space concepts', true],
  ['Archaeological Mysteries', 'Egyptian pyramids · Construction mysteries · Ancient knowledge · Egyptian mythology where relevant', true],
  ['Conspiracy / Secretive Claims', 'Area 51', true],
  ['Unexplained Events', 'Malaysia Airlines Flight MH370 · Bermuda Triangle', true],
  ['Extraterrestrial / Alien Claims', 'Alien encounters · Alleged abductions · Extraterrestrial evidence · Ancient-alien theories', false],
  ['Historical Mysteries', 'Atlantis · Lost civilizations · Mysterious historical events · Unidentified historical figures', false],
  ['Paranormal', 'Ghosts · Hauntings · Apparitions · Unexplained sounds · Poltergeist cases', false],
  ['UAP / Unidentified Phenomena', 'UFO sightings · Unidentified aerial phenomena · Strange radar observations · Unexplained objects', false],
]
export const OBJECTIVES = ['Encourage active exploration', 'Improve comprehension', 'Support interpretation of uncertainty', 'Accommodate multiple perspectives', 'Sustain curiosity and engagement']
export const APPROACHES = [
  ['01 / Digital platform', 'Centralised Website', 'Primarily relies on text, images, and conventional screen-based navigation, limiting spatial exploration.'],
  ['02 / Mobile experience', 'Mobile Application', 'Small-screen interactions restrict the sense of scale and presence needed to explore complex environments.'],
  ['03 / Audiovisual media', 'Interactive Documentary', 'The experience is largely organised around pre-produced media and offers limited freedom to investigate a 3D space.'],
  ['04 / Physical experience', 'Museum or Exhibition', 'Requires a physical venue and cannot easily recreate inaccessible locations or impossible environments.'],
  ['05 / Spatial computing', 'Anomaly Observatory VR', 'Combines spatial presence, active exploration, and interactive storytelling within a unified virtual environment.'],
]

/* ---------- 03 research (PDF p06–p16) ---------- */
export const METHOD = [
  ['Primary research', 'Gossomaly sessions: 20 informal interviews and a 13-question questionnaire.'],
  ['Secondary research', 'Articles, three VR case studies and a competitive analysis.'],
  ['Synthesis', 'Affinity map, user persona, empathy map and customer journey.'],
  ['Definition', 'Problem statement, opportunity areas and How Might We questions.'],
]
export const QUESTIONS = [
  'Do you watch or follow content about mysterious, paranormal, or unexplained things? Where do you usually watch or find it?',
  'What type of mysterious or unexplained cases do you find most interesting? Why?',
  'What do you enjoy about watching or learning about these cases?',
  'Can you tell me about a case that you found really interesting or memorable? Why did it stay with you?',
  'When you find an interesting case, how do you usually learn more about it?',
  'What problems or frustrations do you face while watching or learning about these cases?',
  'Is there anything you find difficult to understand or imagine properly when learning about a case?',
  "How do you know whether the information you're watching or reading is true or trustworthy?",
  'What do you think is missing from the way these cases are currently shown or explained?',
  'Have you ever used VR before? If yes, what was your experience like?',
  'If you could experience a mysterious case in VR and explore what happened, how would you feel about it?',
  'What type of mysterious or unexplained case would you most like to experience in VR, and why?',
  'What would make a VR experience like this interesting for you, and is there anything that might make you uncomfortable or stop you from using it?',
]
export const DISCOVER = [['YouTube', 100], ['Google', 75], ['Netflix', 65], ['Friends / Discussions', 80], ['Instagram', 60]]
export const CATEGORIES = [['Time / Temporal Anomalies', 30], ['Archaeological Mysteries', 25], ['Space & Cosmic Mysteries', 20], ['Conspiracy / Secretive Claims', 10], ['Unexplained Events', 10]]
export const CHALLENGES = [
  'Limited opportunities to experience cases beyond screens',
  'Curiosity can build up or fade depending on how the case is presented',
  'Conflicting theories and perspectives can make it difficult to understand what to believe',
  'Fragmented information across multiple sources',
  'Difficulty verifying and trusting information',
]
export const INSIGHTS = [
  'Curiosity drives users to explore mysterious and unexplained cases beyond surface-level information.',
  'Users rely on multiple platforms to discover cases, gather information, and connect different perspectives.',
  'Discussions encourage users to exchange theories, interpretations, and unanswered questions.',
  'Information is often fragmented, repetitive, conflicting, and difficult to verify across sources.',
  'Complex and abstract phenomena can be difficult to visualise and understand through conventional content.',
  'Users have limited opportunities to experience inaccessible cases and environments beyond screens.',
  'Existing XR experiences often focus on specific subjects rather than multiple anomaly categories.',
  'Immersive experiences can encourage more active exploration, deeper engagement, and a stronger sense of presence.',
]
export const RIVALS = [
  { logo: 'logo-khufu', n: 'Horizon of Khufu' },
  { logo: 'logo-ucl', n: 'UCL SpaceLab' },
  { logo: 'logo-timelab', n: 'TimeLab' },
]
export const COMP = [
  ['Technology', 'Free-roaming VR', 'VR + immersive / 360° experience', 'Virtual Reality', 'XR / VR'],
  ['Main theme', 'Ancient Egypt & Pyramids', 'Space, black holes & wormholes', 'Time travel & historical exploration', 'Anomalies and unexplained phenomena'],
  ['Immersive exploration', 'Explore reconstructed environments', 'Explore difficult-to-visualize cosmic environments', 'Experience different times / places', 'Combine multiple anomaly experiences'],
  ['Interactivity', 'Guided exploration', 'Interactive learning / exploration', 'Interactive activities', 'Interactive exploration of cases'],
  ['Storytelling', 'Guided historical narrative', 'Educational / scientific experience', 'Narrative-based exploration', 'Evidence-based immersive storytelling'],
  ['Real-world context', 'Based on Ancient Egypt & research', 'Based on scientific concepts', 'Uses historical contexts', 'Real documented cases + theories'],
  ['Pyramids / Archaeology', 'Core focus', 'Doesn’t exist', 'Historical settings', 'Explore archaeological mysteries'],
  ['Black holes / Wormholes', 'Doesn’t exist', 'Core focus', 'Doesn’t exist', 'Explore complex cosmic anomalies'],
  ['Time travel', 'Travel into Ancient Egypt virtually', 'Physics concepts may relate to spacetime', 'Core focus', 'Explore temporal anomalies and theories'],
  ['Multiple topics', 'One main subject', 'Space-focused', 'Time-focused', 'Multiple anomaly categories in one platform'],
  ['Evidence / Information', 'Historical research', 'Scientific concepts', 'Historical / informational content', 'Evidence, theories and documented information'],
  ['Strength', 'Makes inaccessible historical spaces immersive and explorable', 'Makes abstract cosmic concepts easier to visualize', 'Creates an immersive sense of travelling through time', 'Combines exploration + information + mystery'],
  ['Weakness / Gap', 'Limited to one historical subject', 'Focused mainly on scientific / educational space concepts', 'Focused specifically on time travel / history', 'Unified platform for multiple real mysteries and anomalies'],
]
export const AFFINITY = [
  ['Curiosity & Motivation', ['Curiosity about unexplained phenomena', 'Interest in unanswered questions', 'Desire to explore beyond surface-level information', 'Interest in different theories and possibilities']],
  ['Discovery & Exploration Behaviour', ['Discover cases through YouTube, Google, Netflix and Instagram', 'Search across multiple platforms for more information', 'Discuss cases and exchange theories with others', 'Continue exploring when new questions emerge']],
  ['Information & Trust Challenges', ['Information scattered across multiple sources', 'Repetitive and disconnected information', 'Conflicting theories and perspectives', 'Difficulty verifying information and trusting sources']],
  ['Visualization & Accessibility', ['Difficulty visualizing complex phenomena', 'Limited opportunities to experience cases beyond screens', 'Inaccessible locations and environments', 'Abstract concepts are difficult to understand through conventional media']],
  ['Immersive Experience Opportunities', ['Desire for active exploration instead of passive viewing', 'Interest in deeper, more engaging experiences', 'XR can make inaccessible environments explorable', 'Existing XR experiences focus on specific subjects']],
]
export const PERSONA = [
  ['Pain points', ['Information is scattered across multiple platforms.', 'Conflicting theories and perspectives make it difficult to determine what to trust.', 'Complex phenomena are difficult to visualise through conventional content.', 'Verifying the credibility of information can be challenging.', 'Limited opportunities to actively experience mysterious cases beyond screens.']],
  ['Goals', ['Explore mysterious cases beyond surface-level explanations.', 'Find reliable information and connect evidence with different theories.', 'Understand complex phenomena through clear visual explanations.', 'Experience mysteries through immersive and interactive environments.']],
  ['Motivations', ['Uncover the truth behind mysterious and unexplained cases.', 'Discover answers to intriguing questions.', 'Explore different theories and perspectives.', 'Learn about phenomena beyond everyday experiences.', 'Experience mysteries through immersive and interactive exploration.']],
  ['Needs', ['Reliable, well-organised information from multiple sources.', 'Clear visual explanations of complex phenomena.', 'Easy access to documented evidence and different theories.', 'Tools to connect information across different sources.', 'Interactive experiences that encourage active exploration.']],
]
export const EMPATHY = [
  ['Says', ['“Information about mysteries is scattered across multiple platforms.”', '“Different theories make it difficult to know what to believe.”', '“Some phenomena are difficult to understand through videos and articles alone.”', '“I want to explore cases beyond surface-level explanations.”', '“I wish I could experience these places and phenomena more directly.”']],
  ['Thinks', ['Wants to uncover the truth behind unexplained cases.', 'Wonders which sources and theories are trustworthy.', 'Looks for connections between evidence and different perspectives.', 'Wants to understand complex phenomena more clearly.', 'Imagines how immersive exploration could make mysteries more engaging.']],
  ['Feels', ['Curious about unanswered questions and unusual phenomena.', 'Intrigued by conflicting explanations and possibilities.', 'Frustrated when information is fragmented or difficult to verify.', 'Confused when complex concepts are hard to visualise.', 'Excited by the possibility of immersive, interactive exploration.']],
  ['Does', ['Discovers cases through YouTube, Google, Netflix, and social platforms.', 'Searches multiple sources to gather more information.', 'Watches videos and reads articles about mysterious cases.', 'Discusses theories and exchanges perspectives with others.', 'Continues exploring when new questions or discoveries emerge.']],
]
export const JOURNEY = [
  ['Discovery', 'Curious', 'Encounters a mysterious or unexplained case and becomes curious.', 'YouTube, Netflix, Instagram, friends, documentaries', 'Limited context makes it difficult to understand the case initially.', 'Introduce cases through engaging summaries and clear categories.'],
  ['Information Gathering', 'Interested', 'Searches multiple sources to learn more about the case.', 'Google, articles, videos, documentaries, forums', 'Information is scattered, repetitive, and disconnected.', 'Connect relevant information from multiple sources.'],
  ['Evidence & Verification', 'Uncertain', 'Examines available evidence and checks the credibility of information.', 'Research articles, reports, official sources, discussions', 'Difficult to distinguish reliable information from unsupported claims.', 'Clearly separate documented evidence, theories, and speculation.'],
  ['Theory Exploration', 'Fascinated', 'Compares explanations, interpretations, and alternative theories.', 'Documentaries, online communities, articles, discussions', 'Conflicting perspectives create confusion and make connections difficult.', 'Present different theories alongside their supporting evidence and context.'],
  ['Understanding & Visualization', 'Frustrated', 'Tries to understand complex phenomena and imagine inaccessible places or events.', 'Videos, diagrams, images, existing VR/XR experiences', 'Conventional media cannot always communicate spatial or abstract concepts effectively.', 'Use visual and immersive exploration to make complex concepts easier to understand.'],
  ['Deeper Exploration', 'Curious for more', 'Continues investigating unanswered questions and related mysteries.', 'Multiple platforms, saved content, discussions, immersive experiences', 'Exploration remains fragmented and largely passive, with limited opportunities for direct experience.', 'Create a connected, interactive experience that brings cases, evidence, theories, and exploration together.'],
]
export const OPPS = [
  ['Passive Content Consumption', 'The gap between users’ desire to actively investigate mysterious cases and their reliance on watching videos or reading articles.'],
  ['Conflicting Theories & Speculation', 'The difficulty of making sense of different explanations when evidence is incomplete or inconclusive.'],
  ['Complexity & Comprehension', 'The challenge of understanding abstract phenomena and inaccessible environments through conventional media.'],
  ['Uncertainty & Interpretation', 'The difficulty of forming personal interpretations when mysterious cases lack definitive answers.'],
  ['Curiosity & Continued Engagement', 'The gap between users’ initial curiosity about unexplained phenomena and their ability to pursue deeper understanding.'],
]
export const HMW = [
  'How might we enable users to actively explore mysterious cases beyond passive, screen-based content?',
  'How might we help users comprehend phenomena that are difficult to visualize through conventional media?',
  'How might we help users make sense of mysterious cases when available evidence does not lead to clear conclusions?',
  'How might we help users understand conflicting theories and speculation surrounding unexplained phenomena to form their own interpretations?',
  'How might we sustain users’ curiosity as they uncover new questions and possibilities while exploring mysterious cases?',
]

/* ---------- 04 identity (PDF p28, brand files) ---------- */
export const SWATCH = [
  ['Void Black', '#08080D', 3.2], ['Midnight Navy', '#151522', 2.4], ['Dusty Mauve', '#74516F', 1.8], ['Cool Steel', '#9DA7C4', 1.4],
  ['Baby Pink', '#F3BDDC', 1.4], ['Soft Starlight', '#F5EDF5', 1.1], ['White', '#FFFFFF', .8],
]
export const WEIGHTS = [['Light', 300], ['Book', 400], ['Medium', 500], ['Heavy', 800], ['Black', 900]]

/* ---------- 05 design language (PDF p29) ---------- */
export const HOTSPOTS = [
  { x: 52, y: 47, t: 'Visual anchor', d: 'The central orb acts as the primary spatial focal point.' },
  { x: 27, y: 52, t: 'Architectural form', d: 'Curved, layered, lotus-inspired forms define the Observatory’s architecture.' },
  { x: 36, y: 33, t: 'Material accents', d: 'Subtle pink and violet illumination highlights architectural details and edges.' },
  { x: 86, y: 24, t: 'Primary materials', d: 'Dark metallic and glass surfaces establish the Observatory’s futuristic material identity.' },
  { x: 13, y: 66, t: 'Labels & typography', d: 'Provide clear anomaly names, titles, and spatial information.' },
  { x: 50, y: 81, t: 'Exhibit assets', d: 'Display platforms and pedestals showcase individual anomaly sculptures.' },
]
export const DL_MATERIAL = [
  ['dl-materials', 'Primary materials', 'Dark metallic and glass surfaces establish the Observatory’s futuristic material identity.'],
  ['dl-finishes', 'Surface finishes', 'Matte, glossy, and reflective finishes add depth and visual contrast.'],
  ['dl-form', 'Architectural form language', 'Curved, layered, lotus-inspired forms define the Observatory’s architecture.'],
  ['dl-accents', 'Material accents', 'Subtle pink and violet illumination highlights architectural details and edges.'],
  ['dl-orb', 'Signature forms', 'The central orb and sculptural anomaly exhibits create distinctive visual focal points.'],
]
export const DL_CUES = [
  ['dl-directional', 'Directional cues', 'Illuminated pathways guide users through the Observatory.'],
  ['dl-atmosphere', 'Atmospheric cues', 'Ambient lighting and shadows create a cosmic atmosphere.'],
  ['dl-anchor', 'Visual anchors', 'The central orb acts as the primary spatial focal point.'],
  ['dl-identify', 'Anomaly identification', 'Distinct silhouettes help users recognize and locate exhibits.'],
  ['dl-transitioncue', 'Transition cues', 'Visual transitions connect the Observatory with anomaly environments.'],
]
export const DL_UI = [
  ['dl-infopanel', 'Information panels', 'Display anomaly descriptions and options to explore further.'],
  ['dl-navpanel', 'Navigation panels', 'Floating panels provide clear navigation and access to different anomaly sections.'],
  ['dl-buttons', 'Interactive buttons', 'Allow users to select, activate, and navigate through VR options.'],
  ['dl-labels', 'Labels & typography', 'Provide clear anomaly names, titles, and spatial information.'],
  ['dl-audio', 'Audio controls', 'Enable users to access and control audio information within the experience.'],
]
export const DL_ASSETS = [
  ['dl-archasset', 'Architectural assets', 'The lotus-shaped Observatory defines the primary architectural structure.'],
  ['dl-anomalyasset', 'Anomaly assets', 'Distinct 3D models represent the Pyramid, Black Hole, and UFO anomalies.'],
  ['dl-exhibitasset', 'Exhibit assets', 'Display platforms and pedestals showcase individual anomaly sculptures.'],
  ['dl-envasset', 'Environmental assets', 'Planets and celestial objects add depth to the cosmic environments.'],
  ['dl-sigasset', 'Signature assets', 'The central orb and sculptural elements create recognizable visual focal points.'],
]
export const DL_FEEDBACK = [
  ['dl-fb-select', 'Selection feedback', 'Glowing outlines highlight selected objects and indicate user focus.'],
  ['dl-fb-activate', 'Activation feedback', 'Visual button responses confirm user selections and actions.'],
  ['dl-fb-transition', 'Transition feedback', 'Cinematic visual transitions connect the Observatory with anomaly environments.'],
  ['dl-fb-audio', 'Audio feedback', 'Audio indicators provide visual feedback during playback.'],
  ['dl-fb-progress', 'Progress & confirmation', 'Progress indicators communicate loading status and action completion.'],
]

/* ---------- 06 VR (PDF p19–p27, p30, p31) ---------- */
export const EXHIBITS = ['Time / Temporal Anomalies', 'Space & Cosmic Mysteries', 'Archaeological Mysteries', 'Conspiracy / Secretive Claims', 'Unexplained Events']
export const BUILT = ['Egyptian Pyramid', 'Black Hole', 'UFO']
export const STORYBOARD = [
  ['Anomaly Observatory Intro', 'Splash screen & brand reveal'], ['Enter the Observatory', 'Entry'], ['Discover the Unknown', 'Discovery'], ['Choose an Anomaly', 'Selection'],
  ['Uncover Its Story', 'Introduction'], ['Enter Its 3D Environment', 'Transition'], ['Feel the Anomaly Environment', 'Immersive experience'], ['Return to the Observatory', 'Return'],
]
export const MODELS = ['Entrance', 'Central hub', 'Plan view', 'Side elevation', 'Entrance, three-quarter', 'Central orb', 'Hub floor', 'Roof opening']
export const NAV = [
  ['nav-1', 'Enter the Observatory', 'Arrival at the Observatory entrance.'],
  ['nav-2', 'Enter the Central Space', 'Move through the entrance passage into the main hall.'],
  ['nav-3', 'Discover the Anomaly Exhibit', 'Approach the central anomaly exhibition.'],
  ['dl-select', 'Select an Anomaly', 'Interact with the exhibit’s selection interface.'],
  ['nav-5', 'Explore the Anomaly', 'Enter the selected anomaly’s information and exploration interface.'],
  ['nav-6', 'Enter the Anomaly Environment', 'Transition into the dedicated 3D environment.'],
  ['nav-7', 'Explore the 3D Environment', 'Experience the selected anomaly’s immersive surroundings.'],
  ['nav-8', 'Return to the Observatory', 'Exit the anomaly environment and return to the central hub.'],
]
export const WORLDS = [
  { i: 'env-pyr2', t: 'Egyptian Pyramid', k: 'Ancient Egypt', d: 'Three pyramids and the Sphinx beneath a restless night sky.' },
  { i: 'env-bh1', inset: 'env-bh2', t: 'Black Hole', k: 'Space & Cosmic', d: 'Light bends around a glowing disk at the edge of an event horizon.' },
  { i: 'env-ufo', t: 'UFO', k: 'Unexplained event' },
]
export const ROUNDS = [
  {
    r: 'Round 1', sub: 'Low-fidelity Observatory', type: 'Moderated', proto: 'Blender 3D environment', time: '3–5 minutes', tools: 'Blender, laptop, voice recorder, notebook',
    scores: [9, 9.5, 8, 8.5, 7.5],
    lists: [
      ['Pain points', ['Black exterior overpowering the pink color palette.', 'Limited materials, textures, and environmental details.', 'Insufficient lighting, shadows, and visual depth.', 'Missing silhouettes and exterior scenery.', 'Difficulty visualizing the environment and understanding spatial flow.']],
      ['Key insights', ['Lotus-shaped architecture received positive feedback.', 'Five anomaly exhibits were considered well-balanced.', 'Pink-purple cosmic aesthetics were widely appreciated.', 'Users showed strong interest in the VR-based UX concept.', 'More visual elements could improve spatial understanding.', 'A cosmic-inspired exterior could strengthen the overall theme.', 'Further refinement is needed to make the environment more immersive and visually clear.']],
      ['Design iterations', ['Refined the lotus-shaped Observatory architecture and improved its overall structural definition.', 'Introduced material variations, surface textures, and more realistic environmental finishes.', 'Enhanced lighting, shadows, and highlights to create better visibility and spatial depth.', 'Added architectural details and visual elements to make the environment more complete.', 'Introduced silhouettes to improve scale perception and spatial understanding.', 'Improved anomaly exhibit naming, identification, and visual presentation.', 'Refined the overall environment with additional detailing and better visual consistency.']],
    ],
  },
  {
    r: 'Round 2', sub: 'High-fidelity experience', type: 'Moderated & unmoderated', proto: 'Blender 3D environment & Oculus VR environment', time: '5–10 minutes', tools: 'Blender, laptop, Oculus, voice recorder, notebook',
    scores: [10, 10, 9, 8.5, 8.5], avg: '9.2',
    lists: [
      ['Pain points', ['Scene transitions need to be smoother to create a more seamless experience.', 'Playable audio and audio-based anomaly descriptions are missing.', 'The option to return to the Observatory needs clearer placement.', 'Participants expressed interest in exploring a wider range of anomalies.', 'Audio and transition improvements could further strengthen immersion.']],
      ['Key insights', ['The floating lotus-shaped Observatory was highly appreciated for its distinctive architecture and overall concept.', 'The pink exterior and black interior created a balanced and recognizable visual identity.', 'Cosmic scenery, futuristic typography, lighting, and architectural details contributed significantly to the immersive experience.', 'The spacious environment made exploration more engaging and visually appealing.', 'Participants responded positively to the high-fidelity experience, with an average rating of 9.2/10.', 'The concept successfully translated the intended anomaly-exploration experience into a visual and immersive VR environment.']],
    ],
  },
]
export const HEAT_COLS = ['Lotus-shaped Observatory', 'Pink / Cosmic Visual Identity', 'Architecture & Lighting', 'Typography', 'Scene Transitions', 'Audio', 'More Anomalies']
export const HEAT = [[1, 1, 1, 0, 1, 0, 1], [1, 1, 1, 1, 1, 1, 1], [1, 1, 0, 1, 1, 1, 1], [0, 1, 1, 1, 1, 1, 1], [1, 1, 1, 0, 1, 1, 1]]

/* ---------- 07 website (PDF p31, Figma file) ---------- */
export const WEB = [
  ['web-home', 'Home', 'Uncover the unknown.'],
  ['web-explore', 'Explore Anomalies', 'Three worlds. Each its own experience.'],
  ['web-access', 'Access / Download', 'Your journey starts here.'],
]
export const WEB_DETAIL = [['web-pyramid', 'The Egyptian Pyramid Mystery', 'Anomaly page · Ancient Egypt'], ['web-blackhole', 'Black Hole Anomaly', 'Anomaly page · Space & Cosmic']]

/* ---------- 08 showcase: images used nowhere else on the page ---------- */
export const GALLERY = [
  [['obs-21', 'The Observatory seen from below']],
  [['obs-31', 'The entrance with its rings'], ['obs-60', 'Corridor to the pyramid exhibit']],
  [['obs-11', 'Plan view of the lotus'], ['obs-20', 'Interior plan of the lotus']],
  [['render-elevated', 'The central hall from above']],
  [['obs-01', 'The Observatory, three-quarter view'], ['env-bh3', 'Black Hole environment, wide view']],
]

/* ---------- 09 reflection (PDF p32) ---------- */
export const LEARNINGS = [
  ['Transition from traditional UX to immersive UX', 'Explored how UX research and design principles can be translated into an immersive AR/VR/MR product rather than a conventional app, website, or dashboard.'],
  ['Understanding the third dimension', 'Learned how immersive design introduces the Z-axis alongside the X and Y axes, making spatial depth, positioning, scale, and movement essential parts of the design process.'],
  ['Designing for human comfort', 'Understood the importance of limited horizontal and vertical field of view, headset comfort, neck movement, eye strain, and visual accessibility.'],
  ['Spatial design & environment development', 'Learned to evaluate 3D models, interior architecture, lighting, materials, proportions, and spatial arrangements.'],
  ['Technical optimization', 'Gained awareness of model complexity, file sizes, material imports, and asset optimization for VR hardware.'],
  ['Immersive user research & user flow', 'Explored VR familiarity, user comfort, sensory considerations, and user flows built specifically for immersive environments.'],
  ['End-to-end experience design', 'Realized that designing the immersive product alone was not enough. Users also needed a complete journey to access and experience it.'],
  ['Connecting website & VR experience', 'Developed a supporting website where users could register, access the APK download, install it on an Oculus Quest or compatible VR headset, and return to submit feedback.'],
  ['Visual identity & design systems', 'Developed a complete brand identity through logo design, typography, color palette, layout and grid systems, and a design language for the 3D environments.'],
  ['Exploring a new design discipline', 'Discovered how dynamic and exploratory immersive UX can be, strengthening my interest in AR, VR, and MR as a future direction.'],
]
export const LIMITS = [
  'The project was developed within limited academic time and resources, restricting the scope of implementation.',
  'Access to VR hardware was limited, making extensive testing across different devices difficult.',
  'Developing and optimizing detailed 3D environments while maintaining performance was challenging.',
  'The project was limited to three anomaly environments, leaving scope for further expansion.',
  'Some planned immersive features and interactions could not be fully developed within the available timeframe.',
]
export const FUTURE = [
  'Expand the Observatory with additional anomaly environments.',
  'Develop personalized exploration journeys based on individual interests.',
  'Establish seamless integration between the website and VR application.',
  'Integrate spatial audio, voice narration, and interactive sound elements.',
  'Transform the prototype into a fully developed, optimized, and tested product.',
]
