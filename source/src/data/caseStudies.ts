/**
 * ✎ The story behind each project, shown on its case-study page.
 *
 * Written casually on purpose, keep it sounding like me.
 */
export type Decision = {
  /** the question you had to answer */
  question: string
  /** what you chose */
  choice: string
  /** why */
  why: string
  /** what you let go, and why (optional) */
  instead?: string
  /** what it cost you (optional) */
  tradeoff?: string
}

/** what research showed → what you did about it */
export type Insight = { found: string; so: string; quote?: string }

/** a reflection with a short title */
export type Reflection = string | { title: string; body: string }

export type Story = {
  tags: string[]
  /** a short summary shown at the top */
  tldr: string[]
  /** where the problem started */
  origin: string[]
  /** questions that guided the work */
  questions: string[]
  /** what research showed, and what it changed (optional) */
  insights?: Insight[]
  decisions: Decision[]
  /** numbers that came out of it (optional) */
  impact?: { value: string; label: string }[]
  /** what you’d track next (optional) */
  measureNext?: string
  reflections: Reflection[]
}

export const stories: Record<string, Story> = {
  relay: {
    tags: ['product design', 'startup', 'user research', 'interaction design'],
    tldr: [
      'Relay helps parents fix everyday tech problems on their own, when their kids aren’t there to help. You pick the fix, send a link in the chat, and your parent sees exactly what will change before they tap approve.',
      'I was the design lead on a team of 3 at UBC BizTech KickStart 2026. In 5 days we went from interviews to a working Chrome extension and got 2nd place. Now we’re interviewing with an accelerator!!',
    ],
    origin: [
      'Halfway through the competition, my mom called. The café’s POS had stopped working. I was busy, I couldn’t see her screen, and I felt bad that I couldn’t really help.',
      'Before that call we had two other ideas. One about fan culture was fun, but nobody really needed it. One about replying to texts was a real problem, but we couldn’t find a business in it. After the call we had Relay: a link she taps to fix it herself.',
      'But was it just me? We asked 4 students and 4 parents about the last time tech help went wrong over the phone.',
    ],
    questions: [
      'How often do you help your parents with tech, and what’s hardest to explain over the phone?',
      'What makes fixing it yourself scary?',
      'Would you trust a link from your kid?',
    ],
    insights: [
      {
        found: 'Parents are capable. They freeze when no one’s there to guide them. Sunny rated herself 5/5 on smartphones and still got stuck changing her settings.',
        so: 'Skip the call: send a link instead.',
      },
      {
        found: 'The same question comes back a few weeks later, because fixes don’t stick.',
        quote: '“They ask the same question again and again.” — Megan, student',
        so: 'Make the fix reusable.',
      },
      {
        found: 'Over the phone you can’t see their screen, so a 2-minute fix takes 40. And they’re scared of breaking something.',
        so: 'Show every change first, and let them undo.',
      },
    ],
    decisions: [
      {
        question: 'Where does it run?',
        choice: 'A browser extension.',
        why: 'It was quick to build and less invasive, so we could have something that actually worked by demo day.',
        instead: 'A native app. Too much to build in 5 days, and it needs more phone permissions.',
        tradeoff: 'Laptop only for now.',
      },
      {
        question: 'How much control does Relay get?',
        choice: 'Preview + one tap.',
        why: 'I picked this over fixing it instantly. Parents see every step first, and nothing changes until they tap.',
        instead: 'Fixing it instantly, which means asking to control their phone, see their screen and change their settings.',
        tradeoff: 'One extra tap, in exchange for trust.',
      },
      {
        question: 'How do parents know it’s safe?',
        choice: '“Help from Delia” up top, before → after, and an undo on everything.',
        why: 'Parents trust links from their own kid, so the sender is the first thing they see. Since you can’t see their screen, they see exactly what will change. If they’re unsure there’s “Ask Delia first” instead of guessing, and undo makes trying it feel less risky.',
      },
      {
        question: 'How do we make the pitch stick?',
        choice: 'Design the whole deck around a relay race.',
        why: 'You start the fix and your parent finishes it, kind of like handing off a baton. The batons move across every slide, so the idea is there the whole time without us having to keep saying it.',
      },
    ],
    impact: [
      { value: '2nd', label: 'place at KickStart' },
      { value: '4/5', label: 'usefulness rating, from 4 students' },
      { value: '4/4', label: 'parents said they’d open it (self-reported)' },
      { value: '$4', label: 'a month, what students said they’d pay' },
    ],
    measureNext: 'How often parents fix it on their own, and how often they still call.',
    reflections: [
      { title: 'Test with a real parent, on their own phone.', body: 'Five days meant we designed from interviews, not usability tests.' },
      { title: 'Start from a real moment.', body: 'Our best idea came from my mom’s call. Next time I’d look for moments like that on day one.' },
      { title: 'One link, two markets.', body: 'Families now. Next, banks and phone companies sending the same link.' },
    ],
  },
  'this-website': {
    tags: ['web design', 'vibe coding', 'Claude Code', 'Lovable'],
    tldr: [
      'This site started as a pencil sketch: a camera and a matcha you click to get in, graph paper, a camera full of my photos, and a grid of projects.',
      'I fed my lo-fi wireframes into Lovable to get the design, then used Claude Code to host it on GitHub and push it to my website!!',
    ],
    origin: [
      'Every portfolio template I found looked kind of the same, and none of them felt like me.',
      'I wanted it to feel like you were going through a few of my favourite things. So I started on paper, sketched the whole flow and wrote down words that describe me around a little self-portrait.',
    ],
    questions: [
      'How do I make the first few seconds feel like me?',
      'How do I add personality without hiding the actual work?',
      'Can I build something this custom without coding every single line myself?',
    ],
    insights: [
      {
        found: 'Templates all looked the same, so nothing about them said who I am.',
        so: 'Start from my own sketch.',
      },
      {
        found: 'The word cloud around my portrait looked way too crowded on screen.',
        so: 'Show the things I love instead of describing them.',
      },
      {
        found: 'Vibe coding still needs you to know what you want.',
        so: 'Let the sketch make the decisions, and the tools build it.',
      },
    ],
    decisions: [
      {
        question: 'Template or from scratch?',
        choice: 'My own sketch.',
        why: 'Starting on paper kept it mine. The tools helped me build it, but the layout and little details all came from the sketch.',
        instead: 'A portfolio template. Faster, but it would have looked like everyone else’s.',
      },
      {
        question: 'How do people get in?',
        choice: 'You click a camera.',
        why: 'I take photos all the time, so the camera felt right as the way in. It has a shutter sound and everything.',
        tradeoff: 'One extra click before the work, so there’s always a skip intro.',
      },
      {
        question: 'Words or objects for the about page?',
        choice: 'A pegboard of stuff I love.',
        why: 'Polaroids, photocards and a lightstick say a lot more than a list of words.',
        instead: 'A word cloud around my portrait, which looked way too crowded on screen.',
      },
      {
        question: 'How do I get from design to a real website?',
        choice: 'Lovable for the design, Claude Code for hosting.',
        why: 'Lovable turned my wireframes into a design really fast. Then Claude Code put it on GitHub and pushed it live, so when I change something it shows up on my site in a few minutes.',
      },
    ],
    reflections: [
      { title: 'Know what you want first.', body: 'Vibe coding still needs you to know what you want. My sketch made most of the decisions.' },
      { title: 'The little things make it yours.', body: 'The shutter sound and the swinging keychains are what make it feel like me.' },
    ],
  },
  wehappy: {
    tags: ['product design', 'internship', 'localization', 'shipped'],
    tldr: [
      'WeHappy is a social app for Chinese communities around the world, and it was growing from China into North America. My main project was WeClub, a place inside WeHappy for Chinese users to find and join local clubs. It shipped to 50K+ existing users!',
      'I taught the team Discord, designed the discover and create screens, made the icon set and translated the UI. My manager set the layout direction, I worked on other screens with 2–3 designers, and wrote interaction specs with engineers. I also redesigned app screens, redid the website for Western users and designed a 打卡 check-in app.',
    ],
    origin: [
      'WeHappy wanted a place for Chinese users in North America to find local clubs. Discord already does community well, so we modelled it on Discord.',
      'Hardly anyone on my team had used Discord, so I broke it down screen by screen: servers, channels, the explore page and member counts, and what each one taught us.',
      'Then testing showed something we didn’t expect. Many Chinese users never even opened the hub.',
    ],
    questions: ['Is it near me?', 'Is it for me?', 'Is it legit, and is it worth joining?'],
    insights: [
      {
        found: 'Users didn’t feel comfortable in a server they hadn’t joined yet.',
        quote: '“不太习惯，不知道点进去要干嘛” (“Not used to it. I didn’t know what to do in there.”)',
        so: 'Preview a club before joining.',
      },
      {
        found: 'Popular community apps sort by interest. Our users wanted clubs near them.',
        so: 'Start from your city.',
      },
      {
        found: 'The Chinese apps I studied showed much more up front than the Western apps I knew.',
        so: 'Show key info on every card.',
      },
    ],
    decisions: [
      {
        question: 'Copy Discord, or make it ours?',
        choice: 'Local first, in WeHappy’s own look.',
        why: 'It starts from your city, so you can actually meet people. We kept servers and channels and dropped a look that didn’t feel like WeHappy. I pushed for this even as an intern.',
        instead: 'A straight Discord copy, my manager’s first direction. It felt familiar, but you still found groups by interest.',
        tradeoff: 'Smaller cities show fewer clubs. Next step: suggest nearby cities.',
      },
      {
        question: 'How do you know a club is worth joining?',
        choice: 'Active members, and a check mark on verified local clubs.',
        why: 'Active members show a club is alive, so you don’t open every club to check. The check mark on official community groups tells you who you’re joining.',
      },
      {
        question: 'How do new users start a club?',
        choice: 'Preview the default channels before you create.',
        why: 'Server apps were new to a lot of our users, so seeing the channels first means they know what they’re making.',
      },
      {
        question: 'How do you translate a UI?',
        choice: 'Chinese that keeps its meaning and still fits the layout.',
        why: 'Like 频道管理 for Manage Channels and 创建子区 for Create Thread. I also made one icon set with locked and warning states for every channel.',
      },
      {
        question: 'What should the Western website lead with?',
        choice: 'What the app does, in plain English, styled like chat bubbles.',
        why: 'New people need to get it in a few seconds. Making it look like the app’s messages shows them what it feels like instead of just telling them.',
      },
    ],
    impact: [
      { value: '50K+', label: 'existing WeHappy users WeClub launched to' },
      { value: '4.7', label: 'WeHappy’s App Store rating' },
    ],
    measureNext: 'Club views from discover, join rate, clubs created, and members coming back.',
    reflections: [
      { title: 'Design isn’t one style.', body: 'The Chinese apps I studied showed more up front. I learned to ask what people need to decide, not what I can remove.' },
      { title: 'Share your opinion, even as an intern.', body: 'I pushed for city search and WeHappy’s own look, instead of a straight Discord copy.' },
      { title: 'Decide how you’ll measure success, before launch.', body: 'I left before we tracked clubs joined. Next time I’d set that number up front.' },
    ],
  },

  correlation: {
    tags: ['research', 'data visualization', 'HCI'],
    tldr: [
      'Seeing Correlation asks how well people actually see correlation in a scatterplot, and whether the look of the dots changes that. It’s part of the Correlation Project at UBC’s Visual Cognition Lab.',
      'I was a research co-pilot on the opacity condition. I helped set it up, run participant sessions with counterbalanced orders and organize the results for the team.',
    ],
    origin: [
      'Scatterplots are everywhere, and we kind of assume people read them correctly. Our sense of correlation is pretty predictable, but it’s not perfect.',
      'Designers change how dots look all the time, like making them see-through so overlapping points still show up. Nobody really checks whether that changes what people see.',
      'So before running anyone, I read the core papers on correlation perception and learned the tasks the lab uses.',
    ],
    questions: [
      'Do more transparent dots make correlation harder to see?',
      'Is it the same at low and high correlations?',
      'How do we make sure the order people do things in doesn’t mess up the results?',
    ],
    insights: [
      {
        found: 'Transparency is the go-to fix for overlapping dots, so a lot of real charts already use it.',
        so: 'Test opacity, a choice designers make every day.',
      },
      {
        found: 'Accuracy and precision are different things. You can be right on average and still miss small differences.',
        so: 'Measure both, with two tasks.',
      },
      {
        found: 'People usually do worst on whatever they do first and best on whatever they do last.',
        so: 'Rotate the order for every participant.',
      },
    ],
    decisions: [
      {
        question: 'Why opacity?',
        choice: 'It’s something designers do every day.',
        why: 'If transparency changes how people read a chart, that matters for a lot of charts already out there.',
      },
      {
        question: 'How do you measure “seeing correlation”?',
        choice: 'Two tasks: estimation and discrimination (JND).',
        why: 'Estimation tells us how accurate people are, and discrimination tells us how small of a difference they can notice. Together you get accuracy and precision separately.',
      },
      {
        question: 'How do we avoid order effects?',
        choice: 'Counterbalance, so people start on different conditions.',
        why: 'Rotating the order means no condition always gets stuck with the worst data.',
      },
      {
        question: 'Run people right away, or pilot first?',
        choice: 'Pilot the full experiment first.',
        why: 'Participant sessions take a lot of time to set up. Catching problems in a pilot means the real data is actually usable.',
      },
    ],
    reflections: [
      { title: 'Small design choices can be tested.', body: 'You don’t have to guess whether something like dot opacity matters. You can measure it.' },
      { title: 'Good data takes patience.', body: 'Most of research is making sure the data is actually good before you look at what it says.' },
    ],
  },

  arctrail: {
    tags: ['UX/UI design', 'community', 'web app', 'branding'],
    tldr: [
      'Arc’Trail helps Arc’teryx ambassadors, partners and grant recipients find each other based on what they can offer and what they need, so working together doesn’t come down to luck or social media.',
      'I was the UX/UI designer on our team at youCode 2025. In 24 hours I designed the screens and the nature-y visual brand, and we won Best Beginner Team!',
    ],
    origin: [
      'The challenge from Arc’teryx: help community members connect, share resources and work together without relying on regular social media.',
      'Arc’teryx has so many people doing cool stuff outdoors, but they barely ever find each other.',
      'So we put Arc’teryx’s values next to how social apps work, and mapped who the users were: ambassadors, partners and grant recipients.',
    ],
    questions: [
      'What makes two groups a good match, besides follower count?',
      'How can a profile show what someone offers and needs right away?',
      'What would make someone comfortable reaching out to a group they’ve never met?',
    ],
    insights: [
      {
        found: 'Feeds show you who’s popular, not who could actually help you.',
        so: 'Match on fit, not followers.',
      },
      {
        found: 'Social apps don’t really connect people past the surface. What people needed was belonging.',
        so: 'Suggest people who share your values and goals.',
      },
      {
        found: 'Reaching out to strangers is easier when the reason is obvious.',
        so: 'Show strengths and needs side by side on every profile.',
      },
    ],
    decisions: [
      {
        question: 'Match people on popularity or on fit?',
        choice: 'Every profile shows strengths and needs side by side.',
        why: 'Putting what one group offers next to what another group needs makes the reason to connect super obvious.',
      },
      {
        question: 'A feed or suggestions?',
        choice: 'Personalized suggestions based on shared values and goals.',
        why: 'Suggestions keep it about finding the right people, not scrolling.',
        instead: 'Another social feed, which is exactly what the challenge asked us to move away from.',
      },
      {
        question: 'How should it feel?',
        choice: 'Misty mountains, muted colours and lots of space, like Arc’teryx.',
        why: 'We wanted it to feel like it belonged in the Arc’teryx world, so their brand guided the look from the first sketch.',
      },
    ],
    impact: [
      { value: '24', label: 'hours from brief to prototype' },
      { value: 'won', label: 'Best Beginner Team at youCode 2025' },
    ],
    reflections: [
      { title: 'Decide fast, and say why.', body: 'With only 24 hours we had to make calls quickly and keep everyone on the same page about the reason.' },
      { title: 'Design next to the code.', body: 'It was my first time using Supabase and JavaScript alongside a design file.' },
    ],
  },

  roominate: {
    tags: ['product design', 'UX research', 'mobile', 'Swift'],
    tldr: [
      'roominate makes living with roommates less awkward. You can send anonymous alerts, share a schedule and split expenses, so the little stuff doesn’t turn into a big deal.',
      'At nwHacks 2025 I did the UX research and UX/UI design, and helped build the app in Swift.',
    ],
    origin: [
      'We started by looking at student housing problems and what roommates get frustrated about: noise, guests, dishes and money.',
      'What kept coming up surprised us. The chores weren’t the stressful part. Bringing them up was.',
    ],
    questions: [
      'How do you ask your roommate for something without starting a fight?',
      'What needs a real conversation and what could just be a little nudge?',
      'How do you make splitting costs feel fair?',
    ],
    insights: [
      {
        found: 'Talking about shared stuff caused more tension than the actual tasks.',
        so: 'Make the alert about the situation, not the person.',
      },
      {
        found: 'Even how one alert is worded can change how it feels to get it.',
        so: 'Offer a few ready-made alerts, already worded nicely.',
      },
      {
        found: 'The tension came from a bunch of small things at once: schedules, guests, money.',
        so: 'Put alerts, the calendar and expenses in one place everyone can see.',
      },
    ],
    decisions: [
      {
        question: 'Should alerts show who sent them?',
        choice: 'You can send them anonymously.',
        why: 'Without a name on it, the alert is about the situation and not the person, so it’s way less awkward for everyone.',
      },
      {
        question: 'Free text or ready-made alerts?',
        choice: 'A few one-tap alerts like “quiet down”, “no guests” and “clean dishes”.',
        why: 'They’re quick to send and already worded nicely. We kept it simple on purpose.',
        instead: 'Free text, which leaves the hard part, the wording, up to you.',
      },
      {
        question: 'Just messaging, or more?',
        choice: 'Alerts, a shared calendar and an expense tracker all in one app.',
        why: 'Having schedules and costs in the same place means nobody has to ask.',
      },
    ],
    reflections: [
      { title: 'Wording is design.', body: 'Even how one alert is worded can totally change how it feels to get it.' },
      { title: 'Build it, not just draw it.', body: 'It was my first time building with Swift and Xcode, and it changed how simple I kept the UI.' },
    ],
  },

  skintellect: {
    tags: ['UX research', 'UI design', 'AI', 'mobile'],
    tldr: [
      'skintellect is an AI skincare app prototype for anyone who’s confused by all the skincare advice online. A quick survey and a face scan give you honest product picks and an affordable routine that changes with you.',
      'At UXathon 2025 I did UX research and UX/UI design, from onboarding to the face scan and routine screens.',
    ],
    origin: [
      'There’s so much skincare advice online, and a lot of it is contradictory, sponsored or one-size-fits-all.',
      'We started by asking people about their skincare habits and how they decide what advice to trust.',
    ],
    questions: [
      'How can AI advice feel honest and not salesy?',
      'How much do we need to know about someone’s skin before recommending anything?',
      'How do we keep a routine simple enough that people actually stick to it?',
    ],
    insights: [
      {
        found: 'It kept coming back to trust. People didn’t know which recommendations fit their skin, or if they were just being sold something.',
        so: 'Be upfront, and base advice on their actual skin.',
      },
      {
        found: 'Personalization was the main thing people wanted.',
        so: 'Learn from what they tell us and what a face scan picks up.',
      },
      {
        found: 'A perfect routine you give up on doesn’t help anyone.',
        so: 'Keep routines to as few steps as possible, and affordable.',
      },
    ],
    decisions: [
      {
        question: 'How do we learn about someone’s skin?',
        choice: 'A short survey about their concerns, then a face scan.',
        why: 'Using what they tell us and what the scan picks up gives the advice something real to go on.',
      },
      {
        question: 'How many steps in a routine?',
        choice: 'As few as possible.',
        why: 'A routine you actually do every day is better than a perfect one you give up on.',
      },
      {
        question: 'What about price?',
        choice: 'Affordable picks in every routine.',
        why: 'Good advice should fit your real life, and that includes your budget.',
      },
    ],
    reflections: [
      { title: 'Trust is a tone, not a feature.', body: 'Getting people to trust an app is just as much about tone and being upfront as it is about features.' },
      { title: 'Ask first.', body: 'This was my first time doing proper user research, and it set the direction for everything.' },
    ],
  },

  'herschel-wander': {
    tags: ['brand strategy', 'web redesign', 'UX research', 'product'],
    tldr: [
      'A lot of Gen Z sees Herschel as the backpack they had in high school. Herschel Wander turns it into a travel lifestyle brand, with a new product line and a redesigned website.',
      'For the UBC Imprint Case Competition I did the UX research and UX/UI design for the redesign.',
    ],
    origin: [
      'The brief was to make Herschel appeal to Gen Z.',
      'We looked into Gen Z’s values, how they travel and how they see Herschel, and at other lifestyle brands for young adults.',
    ],
    questions: [
      'What does Gen Z actually want from a travel brand?',
      'Can a backpack brand feel like a lifestyle?',
      'How do we make the website feel like exploring?',
    ],
    insights: [
      {
        found: 'Everyone thought of school backpacks. Reliable, but not exciting.',
        so: 'Reposition from “school backpacks” to “travel essentials”.',
      },
      {
        found: 'Gen Z cares about style, showing who they are, and the environment.',
        so: 'A new line you can make yours, in recycled materials.',
      },
    ],
    decisions: [
      {
        question: 'Fix the website or the positioning?',
        choice: 'The positioning first: from “school backpacks” to “travel essentials”.',
        why: 'The new angle gave everything else a direction, including the website.',
        instead: 'Just a prettier website, which wasn’t going to change how people saw the brand.',
      },
      {
        question: 'Redo old products or make new ones?',
        choice: 'A new Wander line with hooks for charms, water bottle holders and recycled materials.',
        why: 'The hooks let you make the bag yours, and the materials show we care about the environment.',
      },
      {
        question: 'What should the homepage focus on?',
        choice: 'Big photos and easy browsing that feels like travel.',
        why: 'We wanted the site itself to tell the travel story, not just say it.',
      },
    ],
    reflections: [
      { title: 'Research shapes strategy, not just screens.', body: 'What we learned about Gen Z ended up shaping the whole pitch.' },
      { title: 'Tie design back to the business.', body: 'A brand case taught me to explain every design decision in terms of what it does for the company.' },
    ],
  },
}
