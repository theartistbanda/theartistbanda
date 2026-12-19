// Adapted from the public Maestro case study; source copy and screenshot colours are preserved.
export type StudyBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string; id: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "video"; src: string; poster: string; width: number; height: number; caption: string }
  | { kind: "figure"; src: string; alt: string; width: number; height: number; caption: string };
export type StudySection = { id: string; title: string; blocks: StudyBlock[] };
export type StudyContent = {
  source: string; intro: string; facts: { label: string; detail: string }[]; sections: StudySection[];
  name?: string; title?: string; subtitle?: string; context?: string; introNotes?: string[];
  cover?: { src: string; alt: string; width: number; height: number; caption: string; video?: string };
  resources?: { href: string; label: string }[];
};

export const maestro: StudyContent = {
  "source": "https://dipeshgurav.com/case-maestro",
  "intro": "Maestro is an AI assistant I designed at TaskUs. It lives inside Google Chat . Team leads, operations managers and client QAs ask it a question in plain words , for example: \"Who are the team members with a schedule adherence of less than 90%?\" Maestro reads the business data behind tools like Power BI, Salesforce, ServiceNow and Zendesk. It replies with the number, the people behind it, the likely cause , and a next step: coach, give kudos, or open the source.",
  "facts": [
    {
      "label": "Role",
      "detail": "Lead Product Designer and the only designer: research, conversation design, information and action flows, prototypes, client demos, and design through R&D with the developers"
    },
    {
      "label": "Team",
      "detail": "A TaskUs co-founder, our DVP (who did much of the hands-on proof of concept work himself), senior directors from different departments, a senior development manager, a project manager, developers and me"
    },
    {
      "label": "Timeline",
      "detail": "August 2025 to January 2026"
    },
    {
      "label": "Platform",
      "detail": "A Google Chat app, designed inside a full recreation of the Google Chat interface"
    },
    {
      "label": "Data",
      "detail": "Business systems such as Power BI, Salesforce, ServiceNow, Zendesk and Google. Coaching goes to Boost, and kudos adds XOXO points."
    }
  ],
  "sections": [
    {
      "id": "the-brief",
      "title": "The brief",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "TaskUs was moving off Google products. It was a long journey, and Gmail and Google Chat were the last tools that teams still used every day. Most TaskUs clients used them too. So when clients asked to reach their business data in chat, Google Chat was the place to build it."
        },
        {
          "kind": "paragraph",
          "text": "Our DVP came to me and said we needed to design a conversation. He added the details and shared some documents. Then I started my research."
        },
        {
          "kind": "paragraph",
          "text": "The need was easy to say. A team lead's day turns on a few numbers: schedule attainment, adherence, average handle time (AHT) and customer satisfaction (CSAT). That data sat in many systems. A team lead who wanted to know who was late today, and how many times this week, had to dig for it before they could plan a training session. Maestro had to put that information at their fingertips."
        }
      ]
    },
    {
      "id": "research",
      "title": "Research: how people actually talk",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "First, I looked for products that did something like this. At the time, I found almost nothing to learn from."
        },
        {
          "kind": "paragraph",
          "text": "So I went back to the basics: how do people talk to each other? I read about tone, about length, and about the balance between formal and casual. Then I looked at how most of our users wrote. They were not formal. They were casual, and they used very few words."
        },
        {
          "kind": "paragraph",
          "text": "The devil is in the details, so I gave Maestro the same tone. It says \"Good Morning! Kudos!\" and \"Hey! ... Reach out and make sure everything is okay!\" It is a little casual, and it never uses more words than it needs."
        }
      ]
    },
    {
      "id": "the-questions-came-from-the-users",
      "title": "The questions came from the users",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The first version had to answer the questions team leads and managers really ask. I collected the questions managers ask most often, and their most recent queries. Then I shared a researched list back with them, and they chose the questions they wanted to keep. For example:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "\"Who are the 5 agents with Break and Lunch % more than 15% for the past week?\"",
            "\"Which of my TMs are consistently missing Schedule Attainment target for 2 weeks?\"",
            "\"What has been my team's absenteeism for past 4 weeks?\""
          ]
        }
      ]
    },
    {
      "id": "two-flows",
      "title": "Two flows: told, or asked",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The framework splits Maestro into two flows."
        },
        {
          "kind": "paragraph",
          "text": "Proactive. Maestro speaks first, based on how the team lead (or their admin) set it up. For example: a summary of last week at the start of the shift, an update every 1 or 2 hours on chosen KPIs, or an alert when a number moves in an unusual way."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-brief-1.webp",
          "alt": "Google Chat with the Maestro app open. A morning message says \"Good Morning! Kudos!\", reports schedule attainment of 99% against a 98% target, and lists three team members with Kudos buttons.",
          "width": 1600,
          "height": 904,
          "caption": "The morning brief arrives in Google Chat, and it starts with good news."
        },
        {
          "kind": "paragraph",
          "text": "On demand. The team lead asks a question. Maestro answers, and the team lead asks follow-up questions until they have what they need."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-framework-1.webp",
          "alt": "Early framework board: a dark proactive card, a sketch board that starts with \"Start here: Proactive\" and on-demand blocks for data, insights and coaching, and answer cards explored in dark and light.",
          "width": 1600,
          "height": 578,
          "caption": "The first framework: a proactive brief, and on-demand answers in three blocks, explored in dark and light."
        }
      ]
    },
    {
      "id": "designing-inside-google-chat",
      "title": "Designing inside Google Chat",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Maestro had to run in Google Chat, so it had to follow Google Chat's rules. I wanted to make the build as easy as possible for the developers. So I recreated the Google Chat interface in Figma, and I designed our conversations, tables and charts inside it. Developers saw exactly what they would build, in the place where it would live."
        },
        {
          "kind": "paragraph",
          "text": "Google Chat has many limits on what a message can hold. Buttons, icons inside buttons, tables and charts all took a lot of R&D with the developers to find out what was possible. The design changed as we learned. That is why every version could be built."
        }
      ]
    },
    {
      "id": "one-answer-pattern-for-every-question",
      "title": "One answer pattern for every question",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "In a chat app, it is easy to give every answer a different shape. Then users must read each reply from the start. I set one pattern, so the same kind of information always looks the same:"
        },
        {
          "kind": "list",
          "ordered": true,
          "items": [
            "What Maestro understood. Each answer repeats the question, the date range, the campaign and the result. The team lead can see at once if Maestro read the question correctly.",
            "The people. A short table shows the agents behind the number.",
            "Insights. One line for each agent, with the likely cause.",
            "What to do. A short recommendation, with links to the policy or dashboard behind it. Each link shows its source, for example Glowstick or Power BI.",
            "Act here. A button on each row: Coaching Alert for agents who need help, Kudos for agents who did well.",
            "Feedback. Thumbs up and thumbs down under every answer."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-answer-1.webp",
          "alt": "Google Chat: a team lead asks \"Which team members had a Schedule Attainment of less than 98%?\" Maestro repeats the question, date range, campaign and result, then lists three agents, each with a Coaching Alert button.",
          "width": 1600,
          "height": 904,
          "caption": "An on-demand answer repeats the question, then shows the agents behind the number."
        }
      ]
    },
    {
      "id": "key-design-decisions",
      "title": "Key design decisions",
      "blocks": [
        {
          "kind": "heading",
          "text": "1. Start the shift with a brief, not a dashboard",
          "id": "start-the-shift-with-a-brief"
        },
        {
          "kind": "paragraph",
          "text": "The morning message opens with good news: \"Good Morning! Kudos! Huge shout out to your team for their stellar performance last week!\" Then it goes through four KPIs in a fixed order: schedule attainment, adherence, AHT and CSAT. Most sections give the team result against the target, how many people missed it, and the bottom 3."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-brief-full-1.webp",
          "alt": "The full morning brief: schedule attainment, adherence, AHT and CSAT in turn. Each section has a short table, most with Kudos or Coaching Alert buttons, then insights for each agent, links to policies and dashboards, and recommended training.",
          "width": 1066,
          "height": 4205,
          "caption": "The full morning brief: four KPIs, the bottom 3 for each, the likely causes, resources and actions."
        },
        {
          "kind": "heading",
          "text": "2. Praise and coaching in the same message",
          "id": "praise-and-coaching-in-the-same-message"
        },
        {
          "kind": "paragraph",
          "text": "Agents who met the target get a Kudos button on their row, which adds XOXO points. Agents below the target get a Coaching Alert button, which tags them for coaching in Boost. Both take one tap, so thanks and coaching do not become tasks for later."
        },
        {
          "kind": "heading",
          "text": "3. Causes a team lead can act on",
          "id": "causes-a-team-lead-can-act-on"
        },
        {
          "kind": "paragraph",
          "text": "The early insights were vague, for example: \"Extended conversation duration for Alex Turner.\" I made each line say which part of the number moved, by how much, and over what period:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "\"Alex Turner had higher talk time by 20 seconds over the last 2 weeks.\"",
            "\"Ethan Hawke had higher hold time by 30 seconds over the last 2 weeks.\"",
            "\"Liam Gallagher had higher ACW by 15 seconds over the last 2 weeks.\""
          ]
        },
        {
          "kind": "paragraph",
          "text": "The same AHT number now shows three different coaching needs."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-insights-before-1.webp",
          "alt": "Early insight lines under \"Identified Cause\": extended conversation duration, increased follow-up tasks, and prolonged handling time, one for each agent.",
          "width": 1000,
          "height": 288,
          "caption": "Before: the first insight lines"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-insights-after-1.webp",
          "alt": "Final insight lines: one agent had higher talk time by 20 seconds, one had higher hold time by 30 seconds, and one had higher after-call work by 15 seconds, each over the last 2 weeks.",
          "width": 1000,
          "height": 288,
          "caption": "After: the shipped insight lines"
        },
        {
          "kind": "heading",
          "text": "4. Training for the person, not the team",
          "id": "training-for-the-person"
        },
        {
          "kind": "paragraph",
          "text": "The first version suggested three general courses for everyone, such as \"Leadership Essentials: Navigating the Corporate Landscape.\" The later version links one course to each agent, based on their weak score. For example: \"Communication Training: Boosting Customer Experience. Recommended for Liam Carter.\""
        },
        {
          "kind": "heading",
          "text": "5. Short and simple in a chat window",
          "id": "short-and-simple-in-a-chat-window"
        },
        {
          "kind": "paragraph",
          "text": "Tables show the bottom 3 first. \"Show more\" opens the full list, and \"Show less\" closes it. We also tried simple line graphs in the chat, but nothing complex. A chat window is small, and a chart there must be clear at a glance."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-tables-1.webp",
          "alt": "The same table in two states: three rows with a Show more button, and eight rows with a Show less button. Each row has a Kudos button.",
          "width": 1048,
          "height": 1184,
          "caption": "Tables open with three rows. Show more opens the full list, and Show less closes it."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-chart-1.webp",
          "alt": "An early answer card: the question and result, a table of three team leads' AHT over three weeks, a simple line chart of the same data, three suggested courses with Assign buttons, and Continue and Open PowerBI buttons.",
          "width": 904,
          "height": 1903,
          "caption": "An early answer with a simple line chart, and the accuracy line at the top."
        },
        {
          "kind": "heading",
          "text": "6. Ask for trust first, then earn it",
          "id": "ask-for-trust-first"
        },
        {
          "kind": "paragraph",
          "text": "Early answers carried one line: \"Please validate the results for accuracy.\" In later phases, as accuracy improved and more answers came from RAG-based systems, we showed that line less."
        },
        {
          "kind": "heading",
          "text": "7. Alerts that ask for a reply",
          "id": "alerts-that-ask-for-a-reply"
        },
        {
          "kind": "paragraph",
          "text": "When the scheduling tool (IEX) tags a team member as NCNS (no call, no show), Maestro sends an alert: \"Hey! One of your direct reports, Jordan Ellis, is tagged as NCNS for the shift today. Reach out and make sure everything is okay!\" The team lead replies with one tap:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Acknowledge, contacted TM",
            "Acknowledge, TM can not be contacted",
            "Need Correction, connecting with WFM",
            "Coach"
          ]
        },
        {
          "kind": "paragraph",
          "text": "The alert does not stop at a fact. It ends with an action."
        },
        {
          "kind": "heading",
          "text": "8. Control over the noise",
          "id": "control-over-the-noise"
        },
        {
          "kind": "paragraph",
          "text": "Every alert has a \"Notification Configuration\" chip. It opens the frequency settings in the chat. The team lead picks one: every 1 hour, every 2 hours, 1 hour before the shift ends, or 3 minutes before the shift ends. Maestro confirms the change in one line: \"Frequency changed to '1 hour before the shift ends'.\""
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-alerts-1.webp",
          "alt": "Left: an NCNS alert saying a direct report, Jordan Ellis, is tagged for the shift, with four one-tap replies and a Notification Configuration chip. Right: frequency options for SANS notifications, and a confirmation that the frequency changed to 1 hour before the shift ends.",
          "width": 1600,
          "height": 775,
          "caption": "An NCNS alert with one-tap replies, and the alert frequency settings. SANS was a name the team tried for the chatbot."
        },
        {
          "kind": "heading",
          "text": "9. Errors in plain words",
          "id": "errors-in-plain-words"
        },
        {
          "kind": "paragraph",
          "text": "When Maestro cannot answer, the card says so. It shows a clear \"Error!\" label, the question the team lead asked, and one line that names the problem. For example, a team lead asked for their campaign's GPR attainment (the share of a set target reached over a day, a week or a month). The card explains that the employee is not a direct report of that supervisor."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-error-1.webp",
          "alt": "Google Chat with a Maestro error card: an \"Error!\" label, the question about GPR attainment, and a red line saying the employee Jordan Ellis is not a direct report of supervisor Sam Taylor.",
          "width": 1600,
          "height": 904,
          "caption": "When Maestro cannot answer, it says why, next to the question that was asked."
        }
      ]
    },
    {
      "id": "the-later-version",
      "title": "The later version: from an answer to a watch",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "This version was built too."
        },
        {
          "kind": "heading",
          "text": "1. Insights written from the data",
          "id": "insights-written-from-the-data"
        },
        {
          "kind": "paragraph",
          "text": "Maestro writes a short reading of the numbers: the overall result, the trend, who is at the top and the bottom, and what to do next. For example: team adherence was 95.4%, and the weekly trend moved from 95.1% in week 1 to 96.7% in week 2."
        },
        {
          "kind": "heading",
          "text": "2. Want me to keep an eye on this?",
          "id": "keep-an-eye-on-this"
        },
        {
          "kind": "paragraph",
          "text": "After an answer, Maestro offers to watch the number: \"Set up a periodic check and ping you if there are significant changes? For example: if your adherence drops by 3%.\" One question can become a standing alert. An on-demand answer becomes a proactive one."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-watch-1.webp",
          "alt": "Google Chat: a team lead asks for the team's running adherence. Maestro answers with the result, three paragraphs of insights, links to the adherence policy and dashboard, then asks \"Want me to keep an eye on this?\" with three options.",
          "width": 1600,
          "height": 1707,
          "caption": "After an answer, Maestro offers to keep an eye on the number."
        },
        {
          "kind": "heading",
          "text": "3. Words that say exactly what happens",
          "id": "words-that-say-exactly-what-happens"
        },
        {
          "kind": "paragraph",
          "text": "The first option set had two choices: \"Notify me on significant changes\" and \"Notify me once a hour.\" In a call about the product's tone, with our senior development manager, project manager and senior director, I spoke up for the user. A user would read the hourly option two ways: a message every hour, or a message every hour only when something changes. Those are different things. So I added a third option, and each option now says exactly what it does:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Ping me as soon as it changes",
            "Ping me hourly on significant changes",
            "Send me an hourly summary"
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-watch-options-1.webp",
          "alt": "Three versions of the \"Want me to keep an eye on this?\" card, labelled A, B and C. A and B offer two options. C offers three: ping me as soon as it changes, ping me hourly on significant changes, and send me an hourly summary.",
          "width": 1207,
          "height": 2464,
          "caption": "Options A and B had two choices. Option C splits the hourly choice in two, so each choice says exactly what happens."
        },
        {
          "kind": "heading",
          "text": "4. Ask about a file",
          "id": "ask-about-a-file"
        },
        {
          "kind": "paragraph",
          "text": "A team lead can attach a spreadsheet and ask: \"Analyse this document, who are my top performers?\""
        },
        {
          "kind": "heading",
          "text": "5. Policy answers in the chat",
          "id": "policy-answers-in-the-chat"
        },
        {
          "kind": "paragraph",
          "text": "\"What's the leave policy?\" gets a short summary in a few points. The answer says whose policy it is, for example employees in India, and links the full document."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/maestro-analyse-1.webp",
          "alt": "Google Chat: Maestro summarises the leave policy for employees in India, and the team lead attaches a spreadsheet with the message \"Analyse this document, who are my top performers?\"",
          "width": 1600,
          "height": 904,
          "caption": "A policy answer in the chat, and a spreadsheet attached for analysis."
        }
      ]
    },
    {
      "id": "prototypes-for-the-room",
      "title": "Prototypes for the room",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I made one prototype for each flow, and I demoed both to clients, with VPs and directors in the room."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Proactive (\"Auto-Delay\"). The messages arrive in one go, as a scheduled summary or an alert would.",
            "On demand (\"On-Click\"). Each step comes on a click, as a team lead asks a question and then a follow-up."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Both run inside the full Google Chat screen with TaskUs branding. Clients saw Maestro where their teams would use it."
        }
      ]
    },
    {
      "id": "outcome",
      "title": "Outcome",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Maestro went live as a service, configured for many clients, so they could reach their business data in chat, on demand and proactively. Internal TaskUs OMs and client QAs used it to manage their campaigns. Maestro became TaskUs's own operational tool."
        }
      ]
    },
    {
      "id": "what-i-learned",
      "title": "What I learned",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Learn how people talk before you design how a product talks. I found almost nothing to copy, so I studied conversation itself. Our users were casual and short with words, so Maestro had to be too. Tone is a detail, and details decide if people keep using a product."
        },
        {
          "kind": "paragraph",
          "text": "Design inside the real limits. I recreated Google Chat in Figma, so every screen showed what Google Chat could really hold. The limits shaped the design, and that is why every version could be built."
        },
        {
          "kind": "paragraph",
          "text": "Speak for the user when they are not in the room. In a call about tone, the hourly option looked fine to everyone. I knew a user would read it two ways. One more option fixed it before any user was confused."
        }
      ]
    }
  ]
};
