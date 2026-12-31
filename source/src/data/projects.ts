/**
 * ✎ Projects — the grid on the home page and each case-study page read from here.
 * Images live in /public/projects/.
 */
export type Step = { title: string; points: string[] }

export type PrototypeKey = 'relay' | 'arctrail' | 'roominate' | 'skintellect' | 'herschel' | 'wehappy' | 'vcl' | 'site'

export type Project = {
  slug: string
  /** soft brand-tinted background for previews */
  tint: string
  /** the moving preview on hover + case-study hero */
  preview: { device: 'laptop' | 'phones' | 'viz'; screens: string[]; extras?: string[] }
  /** the hands-on prototype shown on the case study */
  prototype: { key: PrototypeKey; title: string; hint: string }
  title: string
  category: string
  year: string
  event: string
  /** one line for the project card */
  description: string
  /** a short paragraph at the top of the case study */
  overview: string
  thumb: string
  /** image beside "where it started" (optional) */
  hero?: string
  accent: string
  facts: { label: string; value: string }[]
  challenge: string
  goals: string[]
  achieved: string[]
  process: { image: string; steps: Step[] }
  feature: { name: string; body: string; image?: string; chart?: 'stimuli'; /** show the image full width under the text */ wide?: boolean }
  /** separate pieces of work inside one project (shown as "the work") */
  parts?: { title: string; kind: string; body: string; images: string[]; phones?: boolean; labels?: string[] }[]
  /** heading for the parts section, e.g. “the work · 4 projects” */
  workLabel?: string
  gallery: { image: string; caption: string; tall?: boolean }[]
  links: { label: string; href: string }[]
}

const img = (slug: string, part: string) => `projects/${slug}-${part}.webp`

export const projects: Project[] = [
  {
    slug: 'relay',
    tint: 'linear-gradient(160deg,#fbe6d4 0%,#f6d2b8 50%,#cfe8f6 100%)',
    preview: { device: 'laptop', screens: ['relay/landing-full.webp', 'relay/compose-0.webp', 'relay/compose-1.webp', 'relay/compose-2.webp', 'relay/slide-01.webp'] },
    prototype: { key: 'relay', title: 'send mom a fix', hint: 'pick what mom needs, make a link, send it, then approve it on her phone' },
    title: 'Relay',
    category: 'Product Design · Startup',
    year: '2026',
    event: 'KickStart 2026 · 2nd place',
    description: 'Helping parents fix everyday tech problems on their own, when their kids aren’t there to help.',
    overview:
      'Relay started with my mom calling mid-competition because the café’s POS stopped working, and me not being able to see her screen. You pick the fix, send a link in the chat, and your parent sees exactly what will change before they tap approve. I was the design lead on a team of 3 at BizTech KickStart 2026 and we got 2nd place!',
    thumb: 'relay/slide-01.webp',
    hero: 'relay/mom-call.webp',
    accent: '#e0681a',
    facts: [
      { label: 'built at', value: 'UBC BizTech KickStart 2026' },
      { label: 'award', value: '2nd place' },
      { label: 'worked as', value: 'Design lead, team of 3 (me on design, teammates on the build and marketing)' },
      { label: 'tools', value: 'Figma, Claude' },
      { label: 'learned', value: 'Customer interviews, pitching, pricing a product' },
      { label: 'when', value: '5 days · Nov 2026, still going' },
    ],
    challenge: 'How might we help parents fix everyday tech problems on their own, and stay in control?',
    goals: [
      'Show exactly what will change, before it does',
      'Approve first and undo anytime, so a mistake isn’t permanent',
      'Keep the link in the chat, so next time they redo it without calling',
    ],
    achieved: [
      'A working Chrome extension (laptop only for now) that changed a real Facebook privacy setting',
      'An approval screen with before → after, Approve & start, Ask Delia first, and undo',
      'A landing page and waitlist, plus a pitch deck that won 2nd place',
    ],
    process: {
      image: '',
      steps: [
        { title: 'why', points: ['My mom called mid-competition when the café’s POS broke', 'Dropped two earlier ideas: one fun but not needed, one real but with no business'] },
        { title: 'ask', points: ['Asked 4 students and 4 parents about the last time phone help went wrong', 'Turned what we heard into 3 design moves'] },
        { title: 'design', points: ['Mapped the flow for both sides of the call', 'Designed the approval screen and built it as a Chrome extension'] },
        { title: 'pitch', points: ['Made the demo day deck around a relay race idea', 'Pitched the family plan and a business plan'] },
      ],
    },
    feature: {
      name: 'Every change, shown first',
      body: 'You pick the fix and send the link in the chat. Your parent sees “Help from Delia” up top, exactly what will change, and every step. Nothing changes until they tap Approve & start, there’s Ask Delia first if they’re unsure, and they can undo anytime. The link stays in the chat, so next time they can redo it without calling.',
      image: 'relay/compose-1.webp',
    },
    workLabel: 'the work · 5 pieces',
    parts: [
      {
        title: 'Pitch deck',
        kind: 'demo day',
        body: 'I designed our demo day deck around a relay race. The orange baton is you and the blue one is your parent, and it moves across the bottom of every slide as the pitch goes on.',
        images: ['relay/slide-01.webp', 'relay/slide-03.webp', 'relay/slide-10.webp'],
      },
      {
        title: 'Landing page',
        kind: 'web · waitlist',
        body: 'A simple page to explain Relay in a few seconds and get people on the waitlist. The trust section is for parents who’ve been told to never click links.',
        images: ['relay/landing-top.webp'],
      },
      {
        title: 'Sender flow',
        kind: 'web app',
        body: 'You type what Mom needs, check the steps Relay came up with, and send her the link in the chat she already uses.',
        images: ['relay/new-link.webp', 'relay/compose-2.webp'],
      },
      {
        title: 'The approval screen',
        kind: 'design · trust',
        body: '“Help from Delia” up top, because parents trust links from their own kid. Before → after up front, every step listed, and nothing changes until they tap. Unsure? Ask Delia first. And you can undo anytime.',
        images: ['relay/approval.webp'],
      },
      {
        title: 'Parent view',
        kind: 'mobile',
        body: 'Everything is in her language, every step is shown before anything changes, and she approves with one tap. There’s always an undo button.',
        images: ['relay/phone-0.webp', 'relay/phone-1.webp', 'relay/phone-3.webp'],
        phones: true,
      },
    ],
    gallery: [
      { image: 'relay/slide-02.webp', caption: 'the questions parents ask' },
      { image: 'relay/slide-08.webp', caption: 'why fixes don’t stick' },
      { image: 'relay/slide-11.webp', caption: 'what we learned' },
    ],
    links: [
      { label: 'Devpost', href: 'https://devpost.com/software/relay-0remq4' },
      { label: 'GitHub repo', href: 'https://github.com/graceco22/relay' },
    ],
  },
  {
    slug: 'wehappy',
    tint: 'linear-gradient(160deg,#fde4e7 0%,#f8c3cb 55%,#f29aa8 100%)',
    preview: { device: 'phones', screens: ['screens/wh-3.webp', 'screens/wh-5.webp', 'screens/wh-4.webp', 'screens/wh-6.webp', 'screens/wh-1.webp', 'screens/wh-2.webp'] },
    prototype: { key: 'wehappy', title: 'go on a 打卡 trip', hint: 'pick a city and check in at a few spots, like the city check-in site i designed' },
    title: 'WeHappy',
    category: 'Product Design · Internship',
    year: '2025',
    event: 'HappyVV · Product & Community Intern',
    description: 'WeClub: helping Chinese users find and join local clubs across North America, inside WeHappy. Shipped to 50K+ users.',
    overview:
      'WeHappy is a social app for Chinese communities, and it was growing into North America. My main project was WeClub, a place to find and join local clubs. We started from Discord, then testing showed our users wanted clubs near them, so we made it local first. It shipped to 50K+ users! I also redesigned app screens, the website for Western users and a 打卡 check-in app.',
    thumb: 'screens/wh-3.webp',
    hero: 'screens/wh-4.webp',
    accent: '#e8344e',
    facts: [
      { label: 'built at', value: 'HappyVV (WeHappy)' },
      { label: 'worked as', value: 'Product & Community Intern' },
      { label: 'tools', value: 'Figma' },
      { label: 'learned', value: 'Shipping with an engineering team, bilingual design' },
      { label: 'when', value: 'June 2025 – June 2026' },
      { label: 'award', value: 'WeClub shipped to 50K+ users' },
    ],
    challenge: 'How might we help Chinese users find and confidently join local clubs, even if server apps are new to them?',
    goals: [
      'Help users find clubs near them, not just by interest',
      'Show enough on every card to decide before joining',
      'Make joining feel OK, even if server apps are new to you',
      'Introduce WeHappy clearly to Western audiences',
    ],
    achieved: [
      'Designed WeClub’s discover clubs, city filter and create preview, which shipped',
      'One icon set with locked and warning states for every channel',
      'UI translation that keeps its meaning and fits the layout',
      'Redesigned the app’s key screens and the website for Western audiences',
      'Designed a 打卡 city check-in app with progress for each city',
    ],
    process: {
      image: '',
      steps: [
        { title: 'teardown', points: ['Broke Discord down screen by screen for a team that hadn’t used it', 'Mapped what each pattern taught us'] },
        { title: 'test', points: ['Many Chinese users never opened the hub', 'Three moves: preview first, start from your city, key info on every card'] },
        { title: 'design', points: ['Discover clubs, city filter and create preview', 'Icon set and UI translation'] },
        { title: 'ship', points: ['Interaction specs with engineers', 'Launched inside WeHappy to 50K+ users'] },
      ],
    },
    feature: {
      name: 'WeClub, in the live app',
      image: 'weclub/slide-discover.webp',
      wide: true,
      body: 'Discover clubs starts from your city, lets you browse by type, marks verified local clubs and shows how many members are active. It launched inside WeHappy to 50K+ existing users.',
    },
    gallery: [
      { image: 'weclub/opt-discord.webp', caption: 'Discord as-is · for reference' },
      { image: 'weclub/opt-copy.webp', caption: 'let go: a straight Discord copy' },
      { image: 'weclub/opt-chosen.webp', caption: 'chosen: local first, WeHappy style' },
    ],
    workLabel: 'the work · WeClub + 3 more',
    parts: [
      {
        title: 'WeClub',
        kind: 'shipped · 50K+ users',
        body: 'Three key decisions. Clubs start filtered to your city, so you don’t open every club to check. Active members show a club is alive. And you see the default channels before you create, so new users know what they’re making.',
        images: ['weclub/city-dropdown.webp', 'weclub/discover-clubs.webp', 'weclub/create-preview.webp'],
        phones: true,
      },
      {
        title: 'App redesign',
        kind: 'UX/UI · mobile app',
        body: 'Redesigned the main screens of the app, like sign-in, profiles, the discover feed, messages and posts, and made sure it looked clean in both Chinese and English.',
        images: ['screens/wh-3.webp', 'screens/wh-4.webp', 'screens/wh-5.webp'],
        phones: true,
      },
      {
        title: 'Website for Western audiences',
        kind: 'web redesign',
        body: 'Redid the website so people who aren’t Chinese can get what the app is right away. Plain English, chat bubbles that tell the story, and obvious download buttons.',
        images: ['screens/ws-1.webp', 'screens/ws-2.webp'],
      },
      {
        title: 'Teaching Discord',
        kind: 'research · teardown',
        body: 'Hardly anyone on my team had used Discord, so I broke it down screen by screen: servers, channels, the explore page and member counts, and what each one taught us.',
        images: ['weclub/teardown.webp'],
      },
      {
        title: 'The icon set',
        kind: 'UI · system',
        body: 'One system, with locked and warning states for every channel type, plus dark mode.',
        images: ['weclub/box-icons.webp'],
      },
      {
        title: '打卡 city check-in app',
        kind: 'product concept',
        body: 'A 打卡 app for exploring cities. Pick a city, find popular spots on the map, check in, and see how many you’ve done.',
        images: ['screens/ck-1.webp', 'screens/ck-2.webp'],
      },
    ],
    links: [],
  },
  {
    slug: 'correlation',
    tint: 'linear-gradient(160deg,#e9eef8 0%,#d3def0 55%,#b9cbe6 100%)',
    preview: { device: 'viz', screens: [] },
    prototype: { key: 'vcl', title: 'try the task yourself', hint: 'pick the plot that looks more correlated. it gets harder as you get better' },
    title: 'Seeing Correlation',
    category: 'Data Visualization Research',
    year: '2025',
    event: 'UBC Visual Cognition Lab · Co-Pilot',
    description: 'How well can people actually see correlation in a scatterplot, and does the look of the dots change that?',
    overview:
      'At UBC’s Visual Cognition Lab I worked on the Correlation Project, which looks at how people see correlation in scatterplots. My part was the opacity condition: does making the dots more or less see-through change how well people can judge correlation?',
    accent: '#2a78d6',
    thumb: '',
    facts: [
      { label: 'built at', value: 'UBC Visual Cognition Lab' },
      { label: 'worked as', value: 'Research Co-Pilot' },
      { label: 'tools', value: 'Git, VS Code' },
      { label: 'learned', value: 'Experiment design, psychophysics' },
      { label: 'when', value: 'April 2025 – September 2025' },
    ],
    challenge: 'Does the opacity of the points in a scatterplot change how precisely people perceive correlation?',
    goals: [
      'Measure how precisely and accurately people perceive correlation',
      'Keep results free of order and practice effects',
    ],
    achieved: [
      'Helped run participant sessions with counterbalanced condition orders',
      'Helped organize the results for the team',
    ],
    process: {
      image: '',
      steps: [
        { title: 'research', points: ['Read the core papers on correlation perception', 'Learned the Stevens and JND tasks, Weber’s and Fechner’s laws'] },
        { title: 'define', points: ['Set up the opacity condition', 'Planned a counterbalanced order for each participant'] },
        { title: 'pilot', points: ['Tested the full experiment before running participants'] },
        { title: 'run', points: ['Ran participant sessions', 'Organized the results for the team'] },
      ],
    },
    feature: {
      name: 'What participants compare',
      body: 'Every plot here has the same correlation, only the dot opacity changes. Does that make it harder to see? (I made this for the page, it’s not real study data.)',
      chart: 'stimuli',
    },
    gallery: [],
    links: [],
  },
  {
    slug: 'arctrail',
    tint: 'linear-gradient(160deg,#e4ecee 0%,#cfdcdf 55%,#b9ccd0 100%)',
    preview: { device: 'laptop', screens: ['figma/at-2.webp', 'figma/at-3.webp', 'figma/at-4.webp', 'figma/at-5.webp', 'figma/at-6.webp', 'figma/at-7.webp', 'figma/at-8.webp', 'figma/at-9.webp', 'figma/at-10.webp'] },
    prototype: { key: 'arctrail', title: 'find your collaborators', hint: 'pick what you bring and what you need, then get matched' },
    title: 'Arc’Trail',
    category: 'UX/UI Design',
    year: '2025',
    event: 'youCode 2025 · Best Beginner Team',
    description: 'A platform that helps Arc’teryx partners find each other based on what they can offer and what they need.',
    overview:
      'Arc’Trail helps Arc’teryx partners find each other based on what they’re good at and what they need help with. We made it in 24 hours and won Best Beginner Team at youCode 2025!',
    thumb: img('arctrail', 'thumb'),
    hero: img('arctrail', 'hero'),
    accent: '#4f6d7a',
    facts: [
      { label: 'built at', value: 'youCode 2025 (24-hour hackathon)' },
      { label: 'award', value: 'Best Beginner Team' },
      { label: 'worked as', value: 'UX/UI Designer' },
      { label: 'tools', value: 'Figma, Canva, React' },
      { label: 'learned', value: 'Supabase, JavaScript' },
      { label: 'when', value: 'April 2025' },
    ],
    challenge:
      'How might we create a way for Arc’teryx community members to connect, share resources, and collaborate without relying on traditional social media?',
    goals: [
      'Encourage meaningful peer-to-peer support, not just social media',
      'Highlight each user’s strengths and needs in an intuitive, accessible way',
    ],
    achieved: [
      'Designed collaboration suggestions and value-based matching to support deeper connections',
      'Built profile cards that clearly show each user’s strengths and needs',
    ],
    process: {
      image: img('arctrail', 'process'),
      steps: [
        { title: 'research', points: ['Reviewed Arc’teryx’s brand values and pain points', 'Looked at why social apps don’t really connect people past the surface'] },
        { title: 'define', points: ['Mapped user needs (e.g. belonging)', 'Created user personas: ambassadors, partners, grant recipients'] },
        { title: 'ideate', points: ['Sketched flows to explore layouts', 'Focused on Arc’teryx branding'] },
        { title: 'prototype', points: ['Built the prototype in Figma', 'Profile building and matching'] },
      ],
    },
    feature: {
      name: 'Collaborations',
      body: 'Matches you with partners who share your values and goals, so it’s easier to find people you’d actually want to work with.',
      image: img('arctrail', 'feature'),
    },
    gallery: [
      { image: img('arctrail', 'g1'), caption: 'personalized matching' },
      { image: img('arctrail', 'g2'), caption: 'learn about communities' },
      { image: img('arctrail', 'g3'), caption: 'post your projects' },
    ],
    links: [
      { label: 'Figma prototype', href: 'https://www.figma.com/design/i1HM4MD6qwIovhOnpk3RmK/Arc-Trail--youCode-2025-?node-id=1-3&t=1DvlTFoJv0H6Oapq-1' },
      { label: 'Slide deck', href: 'https://www.canva.com/design/DAGj01xTpPQ/lOxkb267oW6ijowhzmLvlg/view' },
    ],
  },
  {
    slug: 'roominate',
    tint: 'linear-gradient(160deg,#f1f3c6 0%,#c9e6b4 50%,#9fd9c9 100%)',
    preview: { device: 'phones', screens: ['figma/rm-1.webp', 'figma/rm-2.webp', 'figma/rm-3.webp', 'figma/rm-4.webp', 'figma/rm-5.webp', 'figma/rm-6.webp', 'figma/rm-7.webp', 'figma/rm-8.webp', 'figma/rm-9.webp', 'figma/rm-10.webp'] },
    prototype: { key: 'roominate', title: 'send an anonymous alert', hint: 'tap an alert and watch it land on your roommate’s phone' },
    title: 'roominate',
    category: 'Product Design',
    year: '2025',
    event: 'nwHacks 2025',
    description: 'A roommate app that makes living together less awkward.',
    overview:
      'A roommate app to make living together less awkward. You can send anonymous alerts, share a schedule and split expenses, so the little stuff doesn’t turn into a big deal.',
    thumb: img('roominate', 'thumb'),
    hero: img('roominate', 'hero'),
    accent: '#3f8f5e',
    facts: [
      { label: 'built at', value: 'nwHacks 2025' },
      { label: 'worked as', value: 'UX/UI Designer, UX Researcher' },
      { label: 'tools', value: 'Figma, Canva, Swift' },
      { label: 'learned', value: 'Swift, Xcode' },
      { label: 'when', value: 'January 2025' },
    ],
    challenge:
      'How might we make communication between roommates easier and less stressful, especially when it comes to sensitive topics or shared responsibilities?',
    goals: [
      'Create a low-stress way for roommates to communicate needs or concerns',
      'Make shared expense tracking intuitive and transparent',
    ],
    achieved: [
      'Added anonymous alerts to help roommates communicate sensitive topics without conflict',
      'Designed a simple expense tracker to make splitting costs transparent and stress-free',
    ],
    process: {
      image: img('roominate', 'process'),
      steps: [
        { title: 'research', points: ['Searched student housing pain points and roommate frustrations', 'Identified key stressors around communication and responsibilities'] },
        { title: 'define', points: ['Outlined user goals (clarity, low conflict)', 'Created user profiles'] },
        { title: 'ideate', points: ['Sketched out flows for alerts and schedules', 'Kept UI interactions minimal'] },
        { title: 'prototype', points: ['Designed the prototype in Figma', 'Implemented a basic app in Swift'] },
      ],
    },
    feature: {
      name: 'Alerts',
      body: 'Send a nice, anonymous alert straight to your roommate’s phone, so you can bring stuff up without it getting awkward.',
      image: img('roominate', 'feature'),
    },
    gallery: [
      { image: img('roominate', 'g1'), caption: 'calendar', tall: true },
      { image: img('roominate', 'g2'), caption: 'expense tracker', tall: true },
      { image: img('roominate', 'g3'), caption: 'profile', tall: true },
    ],
    links: [
      { label: 'Figma prototype', href: 'https://www.figma.com/design/LvHFGQ31KxkDf7PxGKpd7K/roominate-Alerts?node-id=63-166&t=dyudBE1rxdPkBboN-1' },
      { label: 'Slide deck', href: 'https://www.canva.com/design/DAGclnzooiU/HHqDtq9VHL-T1NcGUTY0hQ/view' },
    ],
  },
  {
    slug: 'skintellect',
    tint: 'linear-gradient(160deg,#eef0e6 0%,#d7e0cc 55%,#b9c9ad 100%)',
    preview: { device: 'phones', screens: ['figma/sk-1.webp', 'figma/sk-2.webp', 'figma/sk-3.webp', 'figma/sk-4.webp', 'figma/sk-5.webp', 'figma/sk-6.webp', 'figma/sk-7.webp', 'figma/sk-8.webp', 'figma/sk-9.webp', 'figma/sk-10.webp', 'figma/sk-11.webp'] },
    prototype: { key: 'skintellect', title: 'build your routine', hint: 'choose your concerns, scan, and get a routine that fits your budget' },
    title: 'skintellect',
    category: 'UX Research + UI',
    year: '2025',
    event: 'UXathon 2025',
    description: 'An AI skincare app that gives you a simple routine made for your skin.',
    overview:
      'An AI skincare app prototype for anyone who’s confused by all the skincare advice online. You do a quick survey and a face scan, and it gives you honest product picks and an affordable routine that changes with you.',
    thumb: img('skintellect', 'thumb'),
    hero: img('skintellect', 'hero'),
    accent: '#5f7f56',
    facts: [
      { label: 'built at', value: 'UXathon 2025' },
      { label: 'worked as', value: 'UX/UI Designer, UX Researcher' },
      { label: 'tools', value: 'Figma, Canva' },
      { label: 'learned', value: 'Figma, User Research' },
      { label: 'when', value: 'January 2025' },
    ],
    challenge:
      'How might we design a personalized AI skincare platform that evolves with users and builds trust through human-centered advice?',
    goals: [
      'Use AI to deliver personalized, honest skincare recommendations that adapt to each user',
      'Simplify routines with clear, minimal-step guidance tailored to individual needs',
    ],
    achieved: [
      'Built a prototype using surveys and facial analysis to generate personalized skincare advice',
      'Designed an interface with budget-friendly recommendations tailored to user needs',
    ],
    process: {
      image: img('skintellect', 'process'),
      steps: [
        { title: 'research', points: ['Researched skincare habits and trust issues with online advice', 'Looked for the knowledge gap in existing skincare apps'] },
        { title: 'define', points: ['Identified key needs (personalization, simplicity)', 'Created user profiles'] },
        { title: 'ideate', points: ['Mapped user flows for onboarding and skin analysis', 'Focused on a clean UI'] },
        { title: 'prototype', points: ['Built the prototype in Figma', 'Facial scan UI, survey, product routine'] },
      ],
    },
    feature: {
      name: 'Personalization',
      body: 'Gives you skincare advice based on your actual skin, not a one-size-fits-all list.',
      image: img('skintellect', 'feature'),
    },
    gallery: [
      { image: img('skintellect', 'g1'), caption: 'face scanning', tall: true },
      { image: img('skintellect', 'g2'), caption: 'personalized routine', tall: true },
      { image: img('skintellect', 'g3'), caption: 'AI chat assistant', tall: true },
    ],
    links: [
      { label: 'Figma prototype', href: 'https://www.figma.com/design/a64RYN8wTkXrhB8orQPK1x/Prototype?node-id=480-462&t=zTPK59qYNL5SGAtj-1' },
      { label: 'Slide deck', href: 'https://docs.google.com/presentation/d/1QtXAbQC13V9FXYXSYs3Oowekj6FWZcqQkLWJQhCabnA/edit?usp=sharing' },
    ],
  },
  {
    slug: 'herschel-wander',
    tint: 'linear-gradient(160deg,#e3e8f3 0%,#c3cde4 55%,#9fb0d6 100%)',
    preview: { device: 'laptop', screens: ['figma/her-1.webp', 'figma/her-2.webp'], extras: ['screens/prod-1.webp', 'screens/prod-6.webp'] },
    prototype: { key: 'herschel', title: 'explore the wander line', hint: 'switch products and colourways, then tap the hotspots' },
    title: 'Herschel Wander',
    category: 'Brand + Web Redesign',
    year: '2025',
    event: 'UBC Imprint Case Competition 2025',
    description: 'A website redesign that makes Herschel feel like a travel brand for Gen Z.',
    overview:
      'Most Gen Z people think of Herschel as their high school backpack. Herschel Wander is our take on making it a travel brand instead, with a new product line and a redesigned website.',
    thumb: img('herschel', 'thumb'),
    hero: img('herschel', 'hero'),
    accent: '#25407a',
    facts: [
      { label: 'built at', value: 'UBC Imprint Case Competition' },
      { label: 'worked as', value: 'UX/UI Designer, UX Researcher' },
      { label: 'tools', value: 'Figma, Canva' },
      { label: 'learned', value: 'User Research' },
      { label: 'when', value: 'February 2025' },
    ],
    challenge:
      'How might we reposition Herschel as a travel lifestyle brand that resonates with Gen Z by blending authenticity and functionality?',
    goals: [
      'Reframe Herschel from “school backpacks” to “travel life essentials”',
      'Create a browsing experience that feels authentic, stylish and easy to explore',
    ],
    achieved: [
      'Redesigned the website with a modern, travel-inspired interface',
      'Introduced a new product line tailored to Gen Z values of style and self-expression',
    ],
    process: {
      image: img('herschel', 'process'),
      steps: [
        { title: 'research', points: ['Analyzed Gen Z values, travel habits and perceptions of Herschel', 'Researched other lifestyle brands targeting young adults'] },
        { title: 'define', points: ['Reframed the brand challenge from “school backpacks” to “travel life essentials”', 'Identified user profiles'] },
        { title: 'ideate', points: ['Sketched new products and the homepage', 'Prioritized seamless browsing'] },
        { title: 'prototype', points: ['Designed the prototype in Figma', 'Included a whole new product line'] },
      ],
    },
    feature: {
      name: 'Redesign',
      body: 'A new product line made for Gen Z. Bags that work for everyday city stuff and for last-minute trips.',
      image: img('herschel', 'feature'),
    },
    gallery: [
      { image: img('herschel', 'g1'), caption: 'user research' },
      { image: img('herschel', 'g2'), caption: 'user profiles' },
      { image: img('herschel', 'g3'), caption: 'backpack features' },
    ],
    links: [
      { label: 'Figma prototype', href: 'https://www.figma.com/design/fNsWq7VVbIDX5bQEjgSqBs/HERschel?node-id=0-1&t=gBPr2cRxOPDEfnch-1' },
      { label: 'Slide deck', href: 'https://www.canva.com/design/DAGcyrOkzFY/3TbjAv8sd1Z24AiO1nmJIQ/view' },
    ],
  },
  {
    slug: 'this-website',
    tint: 'linear-gradient(160deg,#f3efe4 0%,#e3e9dc 55%,#cfdcc4 100%)',
    preview: { device: 'laptop', screens: ['site/entrance.webp', 'site/hero.webp', 'site/gallery.webp', 'site/projects.webp', 'site/about.webp', 'site/pegboard.webp'] },
    prototype: { key: 'site', title: 'from sketch to screen', hint: 'pick a part of the site, then drag to compare my sketch with what i built' },
    title: 'This Website',
    category: 'Web Design · Vibe Coding',
    year: '2026',
    event: 'Personal project',
    description: 'The portfolio you’re on: lo-fi wireframes turned into a design with Lovable, then hosted on GitHub with Claude Code.',
    overview:
      'I wanted a portfolio that felt like me and not a template. I fed my hand-drawn lo-fi wireframes into Lovable to get the design, then used Claude Code to host it on GitHub and push it to my website.',
    thumb: 'site/hero.webp',
    hero: 'site/sketch-full.webp',
    accent: '#5f7356',
    facts: [
      { label: 'built at', value: 'Personal project' },
      { label: 'worked as', value: 'Designer & builder' },
      { label: 'tools', value: 'Claude Code, Lovable' },
      { label: 'learned', value: 'Vibe coding, GitHub, deploying a website' },
      { label: 'when', value: '2026' },
    ],
    challenge: 'How might I make a portfolio that feels personal and playful, while still showing my design and data work clearly?',
    goals: [
      'Make the first few seconds memorable and personal',
      'Keep the projects easy to find and read',
      'Show who I am beyond design and data',
    ],
    achieved: [
      'A camera-and-matcha entrance that you click to step inside',
      'A camera you can flip through for my photos and little memories',
      'Case studies with moving previews and hands-on prototypes',
      'An About page built around a pegboard of the things I love',
    ],
    process: {
      image: '',
      steps: [
        { title: 'sketch', points: ['Drew the wireframe: entrance, hero, camera gallery, projects', 'Brainstormed words for the About page around a self-portrait'] },
        { title: 'gather', points: ['Collected references for typography and feel', 'Picked photos, projects and posters to include'] },
        { title: 'design', points: ['Fed my lo-fi wireframes into Lovable', 'Turned them into a first design of the site'] },
        { title: 'host + iterate', points: ['Used Claude Code to host the site on GitHub', 'Kept refining and pushing updates to my website'] },
      ],
    },
    feature: {
      name: 'Wireframe → Lovable → live',
      body: 'My lo-fi wireframes went into Lovable to get the design. Then I used Claude Code to host it on GitHub, and now whenever I change something it gets pushed to my website.',
      image: 'site/gallery.webp',
    },
    gallery: [],
    parts: [
      {
        title: 'Entrance',
        kind: 'sketch → built',
        body: 'A camera and a matcha with “click to enter”. Now when you click the camera there’s a shutter sound and a flash, and it opens into the site.',
        images: ['site/sketch-entrance.webp', 'site/entrance.webp'],
        labels: ['my sketch', 'built'],
      },
      {
        title: 'Hero + camera',
        kind: 'sketch → built',
        body: 'Graph paper, “hi, i’m delia”, my Chinese name and a camera with a keychain, same as the sketch. I added a ticker of what I’m up to too.',
        images: ['site/sketch-hero.webp', 'site/hero.webp'],
        labels: ['my sketch', 'built'],
      },
      {
        title: 'Camera gallery',
        kind: 'sketch → built',
        body: '“Camera clickable, can click through my own images, each image has a message that pops up.” That note became the photo gallery inside the camera.',
        images: ['site/sketch-camera.webp', 'site/gallery.webp'],
        labels: ['my sketch', 'built'],
      },
      {
        title: 'Projects',
        kind: 'sketch → built',
        body: 'Four boxes that just said “projects modern” turned into a grid where each card plays a little preview when you hover.',
        images: ['site/sketch-projects.webp', 'site/projects.webp'],
        labels: ['my sketch', 'built'],
      },
      {
        title: 'About me',
        kind: 'sketch → rethought',
        body: 'I started with a self-portrait with words all around it. It looked way too busy on screen, so I switched to a pegboard of things I love.',
        images: ['site/sketch-about.webp', 'site/pegboard.webp'],
        labels: ['my sketch', 'built'],
      },
    ],
    links: [{ label: 'View the code on GitHub', href: 'https://github.com/deliaazhang/portfolio' }],
  },
]
