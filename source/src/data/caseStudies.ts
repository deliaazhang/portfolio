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
}

export type Story = {
  tags: string[]
  /** a short summary shown at the top */
  tldr: string[]
  /** where the problem started */
  origin: string[]
  /** questions that guided the work */
  questions: string[]
  decisions: Decision[]
  reflections: string[]
}

export const stories: Record<string, Story> = {
  relay: {
    tags: ['product design', 'startup', 'customer research', 'pitch'],
    tldr: [
      'Relay turns “here’s how” into “here, click this.” You describe a fix, send your parent a link, and they read every step in their own language and approve it in one tap.',
      'I co-founded it with two teammates at UBC BizTech KickStart 2026. I designed the landing page, the prototype UI and the pitch deck, based on interviews with students and parents. We got 2nd place!',
    ],
    origin: [
      'It started with something we’ve all done: helping a parent change a setting online. A two-minute fix turns into screenshots, phone calls, “which button? the blue one?” and eventually “just show me when you come home.”',
      'For a lot of first-gen students it’s even harder, because the help around their parents is mostly in English and their parents are scared of scam links.',
    ],
    questions: [
      'Why don’t tech fixes stick when you explain them over the phone?',
      'Would a parent actually open a link, after being told never to click links?',
      'Who pays for this, the student or a business?',
    ],
    decisions: [
      {
        question: 'A texting tool, or something else?',
        choice: 'A tech-support link instead of a texting tool.',
        why: 'We started out building a texting tool. Then our interviews showed fixes don’t stick, help is mostly in English, and parents are scared of scams. A link that stays in the chat, in their language, fixed all three.',
      },
      {
        question: 'How do we get parents to trust it?',
        choice: 'It comes from their kid, and every step is shown first.',
        why: 'Every parent we talked to said they’d open a Relay link if their kid sent it. So the link always comes from you, nothing changes until they approve, and there’s always an undo.',
      },
      {
        question: 'Who pays?',
        choice: 'The student pays for the family plan, and businesses pay per fix later.',
        why: 'Students told us they’d pay about $4 a month. And once lots of families get stuck on the same screen, that’s proof we can bring to the bank or phone company whose app it is.',
      },
      {
        question: 'How do we make the pitch stick?',
        choice: 'Design the whole deck around a relay race.',
        why: 'You start the fix and your parent finishes it, kind of like handing off a baton. The batons move across every slide, so the idea is there the whole time without us having to keep saying it.',
      },
    ],
    reflections: [
      'Talking to real parents changed the whole product. We wouldn’t have pivoted without those interviews.',
      'Pitching made me way better at explaining a design decision in one sentence.',
    ],
  },
  'this-website': {
    tags: ['web design', 'vibe coding', 'Claude Code', 'Lovable'],
    tldr: [
      'This site started as a pencil sketch. A camera and a matcha you click to get in, graph paper, a camera full of my photos, and a grid of projects.',
      'I fed my lo-fi wireframes into Lovable to get the design, then used Claude Code to host it on GitHub and push it to my website!!',
    ],
    origin: [
      'Every portfolio template I found looked kind of the same and none of them felt like me. I wanted it to feel like you were going through a few of my favourite things.',
      'So I started on paper. I sketched the whole flow and wrote down words that describe me around a little self-portrait.',
    ],
    questions: [
      'How do I make the first few seconds feel like me?',
      'How do I add personality without hiding the actual work?',
      'Can I build something this custom without coding every single line myself?',
    ],
    decisions: [
      {
        question: 'Template or from scratch?',
        choice: 'My own sketch.',
        why: 'Starting on paper kept it mine. The tools helped me build it but the layout and little details all came from the sketch.',
      },
      {
        question: 'How do people get in?',
        choice: 'You click a camera.',
        why: 'I take photos all the time so the camera felt right as the way in. It has a shutter sound and everything.',
      },
      {
        question: 'Words or objects for the about page?',
        choice: 'A pegboard of stuff I love.',
        why: 'The word cloud around my portrait looked way too crowded on screen. Polaroids, photocards and a lightstick say a lot more.',
      },
      {
        question: 'How do I get from design to a real website?',
        choice: 'Lovable for the design, Claude Code for hosting.',
        why: 'Lovable turned my wireframes into a design really fast. Then Claude Code put it on GitHub and pushed it live, so when I change something it shows up on my site in a few minutes.',
      },
    ],
    reflections: [
      'Vibe coding still needs you to know what you want. My sketch made most of the decisions.',
      'The tiny things like the shutter sound and the swinging keychains are what make it feel like mine.',
    ],
  },
  wehappy: {
    tags: ['product design', 'internship', 'community', 'web design'],
    tldr: [
      'WeHappy is a bilingual social app for Chinese communities around the world. At my internship at HappyVV I worked on four things: an app redesign, a website redesign for Western users, a Discord analysis for WeHappy’s community feature, and a 打卡 city check-in app.',
      'I broke down how Discord organizes communities so the team could design our own version, and that feature is in the live app now!',
    ],
    origin: [
      'WeHappy already had messages, group chats and a feed, but one group chat can only do so much. Interest-based communities needed more: separate channels, roles and events.',
      'Discord is really good at this, so before designing anything we wanted to understand exactly how it works, down to the long-press menus, roles and search.',
    ],
    questions: [
      'How does Discord keep huge communities organized?',
      'Which of those patterns actually make sense for our users?',
      'How do you explain WeHappy to someone who’s never heard of it?',
    ],
    decisions: [
      {
        question: 'Start designing, or study Discord first?',
        choice: 'Map out every Discord flow first, all in one Figma board.',
        why: 'Messages, images, links, PDFs, profiles, events and search all work differently. Having one map meant the designers and engineers were looking at the same thing before anyone built anything.',
      },
      {
        question: 'Copy Discord or adapt it?',
        choice: 'Adapt the parts that fit.',
        why: 'Our users and content are pretty different, so we borrowed the structure instead of cloning the whole thing.',
      },
      {
        question: 'What should the Western website lead with?',
        choice: 'What the app does, in plain English, styled like chat bubbles.',
        why: 'New people need to get it in a few seconds. Making it look like the app’s messages shows them what it feels like instead of just telling them.',
      },
      {
        question: 'How do we get people exploring their city?',
        choice: 'A 打卡 site that tracks check-ins for each city.',
        why: 'Seeing “3/10 checked in” makes it feel like a little goal and gives you a reason to come back.',
      },
    ],
    reflections: [
      'Seeing something I analyzed turn into a real feature that real people use was my favourite part of the internship.',
      'Designing in two languages for two audiences made me realize a lot of things I thought were “obvious” really aren’t.',
    ],
  },

  correlation: {
    tags: ['research', 'data visualization', 'HCI'],
    tldr: [
      'At UBC’s Visual Cognition Lab I worked on the Correlation Project, which looks at how people see correlation in scatterplots.',
      'My part was the opacity condition: does making the dots more or less see-through change how well people judge correlation? I helped run participant sessions and organize the results.',
    ],
    origin: [
      'Scatterplots are everywhere and we kind of assume people read them correctly. Turns out our sense of correlation is pretty predictable, but it’s not perfect.',
      'Designers change how dots look all the time, like making them transparent so overlapping points still show up. We wanted to know if that actually changes what people see.',
    ],
    questions: [
      'Do more transparent dots make correlation harder to see?',
      'Is it the same at low and high correlations?',
      'How do we make sure the order people do things in doesn’t mess up the results?',
    ],
    decisions: [
      {
        question: 'Why opacity?',
        choice: 'It’s something designers do every day.',
        why: 'Transparency is the go-to fix for overlapping dots, so it’s worth knowing if it changes how people read the chart.',
      },
      {
        question: 'How do you measure “seeing correlation”?',
        choice: 'Two tasks: estimation and discrimination (JND).',
        why: 'Estimation tells us how accurate people are, and discrimination tells us how small of a difference they can notice. Together you get accuracy and precision separately.',
      },
      {
        question: 'How do we avoid order effects?',
        choice: 'Counterbalance, so people start on different conditions.',
        why: 'People usually do worst on whatever they do first and best on whatever they do last. Rotating the order means no condition always gets stuck with the worst data.',
      },
    ],
    reflections: [
      'You can actually test small design choices like dot opacity instead of just guessing.',
      'Research takes a lot of patience. Most of the work is making sure the data is actually good.',
    ],
  },

  arctrail: {
    tags: ['UX/UI design', 'community', 'web app', 'branding'],
    tldr: [
      'Arc’teryx has so many ambassadors, partners and grant recipients doing cool stuff outdoors, but they barely ever find each other. Arc’Trail matches them based on what they can offer and what they need, so working together doesn’t come down to luck or social media.',
      'In 24 hours I designed the UX/UI and the nature-y visual brand, and we won Best Beginner Team at youCode 2025!',
    ],
    origin: [
      'The challenge from Arc’teryx was to help community members connect, share resources and work together without relying on regular social media.',
      'Looking at Arc’teryx’s values next to how social apps work, the gap was pretty clear. Feeds show you who’s popular, not who could actually help you.',
    ],
    questions: [
      'What makes two groups a good match, besides follower count?',
      'How can a profile show what someone offers and needs right away?',
      'What would make someone comfortable reaching out to a group they’ve never met?',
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
        why: 'We didn’t want to make another social feed. Suggestions keep it about finding the right people, not scrolling.',
      },
      {
        question: 'How should it feel?',
        choice: 'Misty mountains, muted colours and lots of space, like Arc’teryx.',
        why: 'We wanted it to feel like it belonged in the Arc’teryx world, so their brand guided the look from the first sketch.',
      },
    ],
    reflections: [
      'With only 24 hours we had to decide things fast and keep everyone on the same page about why.',
      'It was my first time using Supabase and JavaScript next to a design file.',
    ],
  },

  roominate: {
    tags: ['product design', 'UX research', 'mobile', 'Swift'],
    tldr: [
      'Living with roommates means a lot of awkward little conversations about noise, guests, dishes and money. roominate makes those easier with anonymous alerts, a shared schedule and a simple expense tracker.',
      'At nwHacks 2025 I did UX research and UX/UI design, and helped build the app in Swift.',
    ],
    origin: [
      'We started by looking at student housing problems and what roommates get frustrated about.',
      'What kept coming up was that the chores weren’t the stressful part, bringing them up was. Talking about shared stuff caused more tension than the actual tasks.',
    ],
    questions: [
      'How do you ask your roommate for something without starting a fight?',
      'What needs a real conversation and what could just be a little nudge?',
      'How do you make splitting costs feel fair?',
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
      },
      {
        question: 'Just messaging, or more?',
        choice: 'Alerts, a shared calendar and an expense tracker all in one app.',
        why: 'The tension came from a bunch of small things at once, so it made sense to have schedules and costs in the same place where everyone can see them.',
      },
    ],
    reflections: [
      'It was my first time building with Swift and Xcode.',
      'Even how one alert is worded can totally change how it feels to get it.',
    ],
  },

  skintellect: {
    tags: ['UX research', 'UI design', 'AI', 'mobile'],
    tldr: [
      'There’s so much skincare advice online and a lot of it is contradictory, sponsored or one-size-fits-all. skintellect is an AI skincare app prototype that gives you honest, personalized advice and affordable routines that change with you.',
      'At UXathon 2025 I did UX research and UX/UI design, from onboarding to the face scan and routine screens.',
    ],
    origin: [
      'We started by asking people about their skincare habits and how they decide what advice to trust.',
      'It kept coming back to trust. People didn’t know which recommendations actually fit their skin, or if they were just being sold something.',
    ],
    questions: [
      'How can AI advice feel honest and not salesy?',
      'How much do we need to know about someone’s skin before recommending anything?',
      'How do we keep a routine simple enough that people actually stick to it?',
    ],
    decisions: [
      {
        question: 'How do we learn about someone’s skin?',
        choice: 'A short survey about their concerns, then a face scan.',
        why: 'Personalization was the main thing people wanted. Using what they tell us and what the scan picks up gives the advice something real to go on.',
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
      'This was my first time doing proper user research.',
      'Getting people to trust an app is just as much about tone and being upfront as it is about features.',
    ],
  },

  'herschel-wander': {
    tags: ['brand strategy', 'web redesign', 'UX research', 'product'],
    tldr: [
      'A lot of Gen Z sees Herschel as the backpack they had in high school. Herschel Wander turns it into a travel lifestyle brand, with a new product line and a refreshed website.',
      'For the UBC Imprint Case Competition I did UX research and UX/UI design for the redesign.',
    ],
    origin: [
      'The brief was to make Herschel appeal to Gen Z.',
      'When we looked into Gen Z’s values, how they travel and how they see Herschel, one thing stood out: everyone thought of school backpacks. Reliable, but not exciting.',
    ],
    questions: [
      'What does Gen Z actually want from a travel brand?',
      'Can a backpack brand feel like a lifestyle?',
      'How do we make the website feel like exploring?',
    ],
    decisions: [
      {
        question: 'Fix the website or the positioning?',
        choice: 'Go from “school backpacks” to “travel essentials”.',
        why: 'A prettier website wasn’t going to change how people saw the brand. The new angle gave everything else a direction.',
      },
      {
        question: 'Redo old products or make new ones?',
        choice: 'A new Wander line with hooks for charms, water bottle holders and recycled materials.',
        why: 'Gen Z cares about style and showing who they are. The hooks let you make the bag yours, and the materials show we care about the environment.',
      },
      {
        question: 'What should the homepage focus on?',
        choice: 'Big photos and easy browsing that feels like travel.',
        why: 'We wanted the site itself to tell the travel story, not just say it.',
      },
    ],
    reflections: [
      'The research ended up shaping the whole strategy, not just the screens.',
      'Working on a brand case taught me to tie design decisions back to business goals.',
    ],
  },
}
