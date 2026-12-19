// Fixed case-study content sourced from https://dipeshgurav.com/case-levelup
import type { StudyContent } from "./maestro";

export const study: StudyContent = {
  "source": "https://dipeshgurav.com/case-levelup",
  "title": "LevelUp: a game that runs on business logic",
  "name": "LevelUp",
  "subtitle": "Work that plays like a game",
  "context": "TaskUs",
  "intro": "LevelUp is a gamification platform for TaskUs operations floors. Managers turn a KPI into a timed challenge . Agents compete as their own animated 3D characters on live leaderboards, on their desktops and on the floor TVs. Every sale gets a celebration, and everyone who takes part wins something .",
  "facts": [
    {
      "label": "Role",
      "detail": "Lead Product Designer and the only designer: planning, research, design, demos, handover and visual QA"
    },
    {
      "label": "Team",
      "detail": "A senior director, our SVP as reviewer, a senior development manager, a project manager, front-end and back-end developers, testers"
    },
    {
      "label": "Timeline",
      "detail": "First design in about a week. Launched in January 2024"
    },
    {
      "label": "Platform",
      "detail": "Web, on agent, manager and operations manager desktops, and on floor TVs during live challenges"
    }
  ],
  "cover": {
    "src": "https://dipeshgurav.com/assets/levelup-hero-poster.webp",
    "alt": "Work that plays like a game",
    "width": 1600,
    "height": 900,
    "caption": "Prototype walkthrough: running challenges, the live leaderboard, a New Sale celebration, then Challenge Completed and the MVP board.",
    "video": "https://dipeshgurav.com/assets/levelup-hero.mp4"
  },
  "resources": [],
  "sections": [
    {
      "id": "the-brief",
      "title": "The brief",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Managers on the operations floors wanted a gamification tool to motivate their teams. I had tried gamification twice before, at different times. Each time, the work went cold and the tool moved down the priority list. I felt those attempts were not convincing enough to stick."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-dashboard-1.jpg",
          "alt": "LevelUp dashboard with challenge status, an AHT trend chart, adoption and engagement cards, and a live leaderboard of players with their 3D character avatars.",
          "width": 1280,
          "height": 829,
          "caption": "The leadership dashboard: challenge status, AHT trend, adoption and engagement, and the live leaderboard."
        },
        {
          "kind": "paragraph",
          "text": "Then our senior director came to me with a different question: can you work with 3D objects and make something that feels like a game but works on business logic?"
        },
        {
          "kind": "paragraph",
          "text": "I joined client calls to hear what they wanted in their own words. One client told us to play and watch Farlight 84, a hero shooter, and asked for LevelUp to look as close to it as possible."
        }
      ]
    },
    {
      "id": "my-usual-order-reversed",
      "title": "My usual order, reversed",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "On products like EvaluateUs, I launch a first version with the priority features only, simple enough to use without help. Character comes later: more colour, micro-interactions, delight, and more complex flows as the product grows with its users, the way Figma did."
        },
        {
          "kind": "paragraph",
          "text": "LevelUp needed the opposite. I studied Zoho's gamification and other tools. They asked users to reach many complex goals, and they still looked like business software. I did not want that. So I gave the visuals priority over complex features that nobody would use. LevelUp was never meant to feel like SaaS or an ERP. It was meant to be as much of a game as it could be."
        }
      ]
    },
    {
      "id": "research",
      "title": "Research: a game is not a business app",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Before I designed a screen, I read about how games work: how they hook players and which components they use. My references were Asphalt, other opponent challenge games, and the game the client gave us. Three findings changed how I designed:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Everything is bold. In a game, every button and every screen is flashy, with light and continuous animation around it. So LevelUp tables glow, and celebration screens have animation and planned sound.",
            "Games take more clicks, on purpose. A business app changes a date range with a dropdown. In LevelUp, a date range change or a profile switch covers the full screen. This slower pace gives players room to breathe and get ready.",
            "Fixed frames are fine. Business apps must fit every screen. LevelUp supports a small set of screen sizes, so components keep the right scale and perspective, as they do in a game."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-overlay-1.jpg",
          "alt": "A full-screen Select Date Range overlay with From Date and To Date fields, where a business app would use a small dropdown.",
          "width": 1280,
          "height": 720,
          "caption": "Changing a date range covers the whole screen, the way a game would, to give players a moment to reset."
        }
      ]
    },
    {
      "id": "everyone-wins",
      "title": "Everyone wins",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "This was the one decision we made on purpose, and the idea came from me. Games are cut-throat. A business tool cannot be. No manager wants a teammate to feel pitied because they did not perform. If that happens, the tool fails at its purpose."
        },
        {
          "kind": "paragraph",
          "text": "LevelUp exists to motivate everyone and to celebrate every win: personal, team and company. So in a sales challenge, a teammate still gets something to celebrate even if they have not made a sale yet."
        }
      ]
    },
    {
      "id": "who-it-serves",
      "title": "Who it serves",
      "blocks": [
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Admins and team managers create the games: the KPI to improve (for example sales or upsell), the objective, points per sale, the winning criteria, the teams and the time.",
            "Agents (\"Teammates\" in the product) play. They get an invite, pick a character and compete.",
            "Operations managers and site leaders watch adoption and engagement on a dashboard."
          ]
        }
      ]
    },
    {
      "id": "three-design-rounds-one-live-product",
      "title": "Three design rounds, one live product",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The Figma file has three design versions. The live product has one: development started after version 1.3, admin first, so each client instance could be set up and tested early. Each round changed what the product was, not only how it looked."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Version — What it was — What changed",
            "1.1 — A \"Sales Performance\" leaderboard per site, with photos, top 5 ranks and KPI progress bars — It showed the score, but it did not feel like play. I moved to 3D characters, a lobby and full-screen celebration screens",
            "1.2 — The game: home with My Team and Group views, running and completed challenges, a profile with badges, and celebrations — Frames moved to 1280 x 720, a 16:9 shape that works on a desktop and on a floor TV",
            "1.3 — The system: the admin console, a three-step challenge wizard, reports, a leadership dashboard, and loading, empty and error states — Managers could run LevelUp on their own. Everything in 1.3 went live except the Banter Box, a team chat beside the results"
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-v1-1.jpg",
          "alt": "Version 1.1 of LevelUp: a Sales Performance leaderboard for New York with photos, the top 5 ranks and progress bars for sales, revenue and follow-up contacts.",
          "width": 1440,
          "height": 1024,
          "caption": "Before: version 1.1"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-home-1.jpg",
          "alt": "LevelUp home for an agent, with the group leaderboard in the centre and the agent's full-size 3D character beside a panel of their C-SAT, sales and AHT.",
          "width": 1280,
          "height": 720,
          "caption": "After: the live product"
        }
      ]
    },
    {
      "id": "the-loop",
      "title": "The loop",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Every challenge runs the same loop. A manager sets it up, agents compete, the floor celebrates, rewards land, and the next challenge starts."
        },
        {
          "kind": "paragraph",
          "text": "Every challenge runs the same loop"
        },
        {
          "kind": "paragraph",
          "text": "Set up"
        },
        {
          "kind": "paragraph",
          "text": "Manager, wizard"
        },
        {
          "kind": "paragraph",
          "text": "Compete"
        },
        {
          "kind": "paragraph",
          "text": "Live leaderboard"
        },
        {
          "kind": "paragraph",
          "text": "Celebrate"
        },
        {
          "kind": "paragraph",
          "text": "Flash screens"
        },
        {
          "kind": "paragraph",
          "text": "Reward"
        },
        {
          "kind": "paragraph",
          "text": "Badges, points"
        },
        {
          "kind": "paragraph",
          "text": "Review"
        },
        {
          "kind": "paragraph",
          "text": "Dashboard"
        },
        {
          "kind": "paragraph",
          "text": "next challenge"
        },
        {
          "kind": "paragraph",
          "text": "back to Set up"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-challenges-1.jpg",
          "alt": "Running challenges as three game-style cards, each with a countdown, the challenge type, the time window and the points for each reward level.",
          "width": 1280,
          "height": 720,
          "caption": "Running challenges as game cards, each with its own countdown."
        }
      ]
    },
    {
      "id": "key-design-decisions",
      "title": "Key design decisions",
      "blocks": [
        {
          "kind": "heading",
          "text": "1. Your own animated character",
          "id": "your-own-animated-character"
        },
        {
          "kind": "paragraph",
          "text": "While exploring, I found Ready Player Me, a free custom character builder at the time. Our developers converted those characters into fully rigged Three.js characters that dance, wave and act out dozens of other moves to celebrate a win. I also converted and tested assets in Three.js myself, then gave the developers refined code they could embed. Agents pick from 18 characters, 9 male and 9 female, on their first login, and can change any time. Before today's AI tools, this level of engineering would have been very hard for a team our size."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-characters-1.jpg",
          "alt": "Sixteen of the LevelUp 3D characters, male and female, in two rows, each with a different outfit and style.",
          "width": 1500,
          "height": 910,
          "caption": "Some of the LevelUp characters, built in Ready Player Me and rigged for Three.js."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-profile-1.jpg",
          "alt": "An agent's profile with their 3D character, total points, KPI scores and the badges they have won, with a count for each.",
          "width": 1280,
          "height": 720,
          "caption": "The profile: your character, your points, your KPIs, and every badge you have won."
        },
        {
          "kind": "heading",
          "text": "2. One KPI model for every campaign",
          "id": "one-kpi-model-for-every-campaign"
        },
        {
          "kind": "paragraph",
          "text": "A KPI has a name, a unit (number or percent) and a direction: higher is better, or lower is better. Sales go up; AHT goes down. With this one rule, any campaign KPI can become a challenge, with no custom build."
        },
        {
          "kind": "heading",
          "text": "3. A wizard that shows the game while you build it",
          "id": "a-wizard-that-shows-the-game-while-you-build-it"
        },
        {
          "kind": "paragraph",
          "text": "Creating a challenge takes three steps: Basic, Goal Settings and Rewards. A live challenge card on the right shows exactly what agents will see. When the manager saves, the system enrols every teammate in the selected teams and sends each one an invite. A first-time player picks a character before they join."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-wizard-1.jpg",
          "alt": "Challenge wizard Goal Settings step with the KPI, points per unit, times, dates and repeat rule, and a live preview of the challenge card agents will see.",
          "width": 1280,
          "height": 720,
          "caption": "Goal Settings, with a live preview of the challenge card agents will see."
        },
        {
          "kind": "heading",
          "text": "4. Rewards for more than the top three",
          "id": "rewards-for-more-than-the-top-three"
        },
        {
          "kind": "paragraph",
          "text": "The rewards step has two rows. Traditional milestones cover 1st, 2nd and 3rd position. Motivational rewards cover everyone else: Super Starter for the first sale in the grace period, Best Customer Feedback for quality, and Above and Beyond for extra effort. I wrote ten badge ideas, each with a purpose, so newer and improving agents can win too."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-wizard-2.jpg",
          "alt": "Rewards step with traditional milestones for 1st, 2nd and 3rd position, and motivational rewards: Super Starter, Best Customer Feedback and Above and Beyond.",
          "width": 1280,
          "height": 720,
          "caption": "Rewards for the top three, and for everyone else."
        },
        {
          "kind": "heading",
          "text": "5. Celebrate on the floor, in the moment",
          "id": "celebrate-on-the-floor-in-the-moment"
        },
        {
          "kind": "paragraph",
          "text": "Every sale sets off a grand celebration on screen. Every upsell can make you the MVP. When a challenge ends, the winners go into the Hall of Fame. Each celebration closes itself after a short countdown, so it never blocks work."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-celebrate-1.jpg",
          "alt": "A full-screen New Sale celebration with the agent's 3D character, their rank and points, and a close button with a countdown.",
          "width": 1280,
          "height": 720,
          "caption": "Every sale takes over the screen, then closes itself after a short countdown."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-celebrate-2.jpg",
          "alt": "A Challenge Completed screen with the winners' characters and badges, and a button to the Hall of Fame.",
          "width": 1280,
          "height": 720,
          "caption": "When a challenge ends, the winners go to the Hall of Fame."
        },
        {
          "kind": "heading",
          "text": "6. Status that is always in view",
          "id": "status-that-is-always-in-view"
        },
        {
          "kind": "paragraph",
          "text": "The agent's card (name, level, progress to the next level) sits top left on every screen. The running challenge and its countdown sit top centre. An agent never has to look for where they stand."
        }
      ]
    },
    {
      "id": "the-admin-side",
      "title": "The admin side: a game managers run alone",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The admin console was built first, so each client instance could be set up and tested before the game screens. It keeps LevelUp running without help from the product team."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Groups by campaign, LOB and team, each with its own KPIs and rewards.",
            "KPIs with a unit and a direction, reused across challenges.",
            "Teams and players , with a leader for each team.",
            "Bulk upload of KPI values, with a notification when an upload is done.",
            "Roles , so each site controls who can create and change challenges.",
            "Reports per player and challenge: target, KPI value, points earned and MVP."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Every list shares the same filters: date presets (today, last week, last month, custom), campaign, LOB and site."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-admin-1.jpg",
          "alt": "Admin KPIs list with each KPI's name, who created it, when, and a link to configure it.",
          "width": 1280,
          "height": 720,
          "caption": "Admins define each KPI once and reuse it across challenges."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-admin-2.jpg",
          "alt": "Bulk upload results with one teammate's row open to show each KPI's value, target and points.",
          "width": 1280,
          "height": 720,
          "caption": "Bulk upload results, with each teammate's KPI values, targets and points."
        }
      ]
    },
    {
      "id": "designed-to-be-measured",
      "title": "Designed to be measured",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I designed the leadership dashboard around two questions: are people logging in, and are they playing? The dashboard defines its two headline measures in plain words, on the screen:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Adoption : users who logged in, out of all users provisioned.",
            "Engagement : users who took part in challenges, out of all users provisioned."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Next to them are challenge status (running, finished, aborted, scheduled), KPI trends over time and the overall leaderboard. It also covers the states people often skip: skeleton loaders while data loads, a clear message for empty results, and a clear error message."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/levelup-dashboard-2.jpg",
          "alt": "The same LevelUp dashboard laid out for a 1920 x 1080 floor TV.",
          "width": 1600,
          "height": 900,
          "caption": "The same dashboard on a 1920 x 1080 floor TV."
        }
      ]
    },
    {
      "id": "craft",
      "title": "Craft: a game look on a business frame",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "After I studied each type of screen a game has, I set a style scheme and followed it everywhere: glowing tables, neon on a dark base, HUD-style panels and bold celebration type. Under the look sits a strict structure, with one navigation, one header, and the same filters and tables on every admin screen."
        },
        {
          "kind": "paragraph",
          "text": "LevelUp got its own component library and design system, so every screen kept the same components and styling: navigation items with default, hover and selected states, tabs, dropdowns, challenge cards with a countdown, badge sets, avatar circles and badge animations. Type is Exo 2 for game moments and Poppins for data."
        }
      ]
    },
    {
      "id": "delivery",
      "title": "Delivery: protecting the fun",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I knew the flashy parts would meet friction. Developers are usually asked to ship features on time, not to spend days perfecting one celebration screen. So I had to be both firm and bold to get what I designed into the build."
        },
        {
          "kind": "paragraph",
          "text": "I sat with the developers whenever they had questions or ideas, and I learned a lot from them. With the testers, I flagged every UI and visual difference next to their functional feedback, so the look was tested as seriously as the logic. A product like this only ships when the whole team is on the same page."
        }
      ]
    },
    {
      "id": "outcome",
      "title": "Outcome",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "In the first client demo, the client was so happy that they signed up the same day. Eight priority clients that had asked for a similar tool followed. LevelUp ran on agent, manager and operations manager desktops, and on the floor TVs during live challenges. It was the first gamification system of its kind at TaskUs and became the company standard."
        },
        {
          "kind": "paragraph",
          "text": "Our SVP presented LevelUp at AWS Summit London 2025. The audience gave it a big round of applause for bringing something to corporate software that nobody had seen before."
        }
      ]
    },
    {
      "id": "why-it-mattered-to-me",
      "title": "Why it mattered to me",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "My first job was in a call centre, in 2015, while I was still in college. The call-tagging system was so complex that agents had to memorise the categories, write them down or look them up, while they were already on the next call. In my first weeks, I asked a senior for help with tagging every day, and I kept notes on each call so I could tag it later."
        },
        {
          "kind": "paragraph",
          "text": "When I joined TaskUs in 2021, the industry had moved a long way, but the tools agents use had not moved as much. Many agents come to the floor from travel, delivery, cinema or social media, not from Power BI or Jira. Put an ERP in front of them and they switch off. A frustrated, unmotivated employee is one of the biggest costs a business can carry."
        },
        {
          "kind": "paragraph",
          "text": "As the first and only designer in Digital IT, I raised the standard step by step, from complexity to simplicity: let the user focus on the one thing they came to do on each screen, and design from their experience, not ours. LevelUp is where that thinking went furthest."
        }
      ]
    },
    {
      "id": "what-i-learned",
      "title": "What I learned",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "No effort is wasted. My two earlier gamification attempts prepared me for this one."
        },
        {
          "kind": "paragraph",
          "text": "Games also taught me something about business: when a company thinks about every side of its teammates' day, the floor changes. Challenge days came with prizes, and they were the most energetic days we had. I heard teammates in the lifts and in the cafeteria talking about their characters' stats and how many times they had made the Hall of Fame."
        },
        {
          "kind": "paragraph",
          "text": "I have always wanted to make things people use. Early in my career, I proudly pointed out logos I had designed on the front of buildings. Now my work is on thousands of screens every day. The business has to focus on operations. My job was to give the best experience to the people who use TaskUs products, because often nobody else is thinking about them."
        },
        {
          "kind": "paragraph",
          "text": "When LevelUp launched, even as an MVP, the whole team could not believe what we had achieved. It changed how we worked. My senior director and our SVPs had seen what a great experience can do, and in our next products they pushed for the best possible experience from the first version. They saw that good user experience brings business."
        }
      ]
    }
  ]
};
