// Fixed case-study content sourced from https://dipeshgurav.com/case-evaluateus
import type { StudyContent } from "./maestro";

export const study: StudyContent = {
  "source": "https://dipeshgurav.com/case-evaluateus",
  "title": "EvaluateUs: from typed questions to a live AI customer",
  "name": "EvaluateUs",
  "subtitle": "Data-heavy evaluation, made humane",
  "context": "TaskUs",
  "intro": "EvaluateUs is an AI assessment platform I designed at TaskUs. Teams use it to hire, coach and train agents . An AI scores every answer, and three people read that result: the candidate, the assessor who checks the score, and the manager who decides what happens next .",
  "facts": [
    {
      "label": "Role",
      "detail": "Lead Product Designer and the only designer: research, planning, design, prototypes, handover, and UI testing of the build"
    },
    {
      "label": "Team",
      "detail": "A senior director of development, a senior development manager, developers, testers and me"
    },
    {
      "label": "Timeline",
      "detail": "First version went live in December 2025. AI scenario version: September 2025 to March 2026"
    },
    {
      "label": "Platform",
      "detail": "Web: an admin and manager console, and a candidate assessment page"
    }
  ],
  "cover": {
    "src": "https://dipeshgurav.com/assets/evaluateus-hero-poster.webp",
    "alt": "Data-heavy evaluation, made humane",
    "width": 1600,
    "height": 1030,
    "caption": "Prototype walkthrough: sign in, then create an assessment in four steps: basic information, script, configure and scoping.",
    "video": "https://dipeshgurav.com/assets/evaluateus-hero.mp4"
  },
  "resources": [],
  "sections": [
    {
      "id": "the-brief",
      "title": "The brief",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "TaskUs hires and trains agents for many client campaigns. Before an agent talks to a customer, the campaign needs to know one thing: can this person communicate well? A language check was one round of the interview. The same checks came back in coaching and training."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-dashboard-1.jpg",
          "alt": "EvaluateUs admin dashboard with an active users chart, cards for active assessments, users, attempts and creation, a bar chart of assessments created each day, and a skills pie chart.",
          "width": 1400,
          "height": 900,
          "caption": "The admin dashboard: active users, assessments, attempts, and the skills the AI scored."
        },
        {
          "kind": "paragraph",
          "text": "The data behind those checks lived in fragments: several Google Sheets, Boost for coaching, Workday for one-to-ones, and teammate lists sent around by email. Team leads filtered one sheet to decide whom to coach, and tracked coaching history in another. Nobody could see how hiring and training were going in one place."
        },
        {
          "kind": "paragraph",
          "text": "The PRD set the business goals: spend less time and effort on manual evaluation, and make scores fairer and more accurate."
        }
      ]
    },
    {
      "id": "planning",
      "title": "Planning: what the product had to do",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I started with a plain list of what the product had to do, and grew it into a PRD. The list covered:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Language evaluations for an interview round, shared through a secret link or a passcode.",
            "Settings for each evaluation: number of attempts, pass marks, anti-cheating rules, fixed or random question order, and scoring by the system or by a person.",
            "A weight for each skill: grammar, sentence construction, tenses, punctuation and spelling.",
            "Questions written in the product, or uploaded as a document.",
            "Automatic scoring, with a person able to review every answer.",
            "Dashboards for recruiters, managers and client campaigns, and a scorecard for candidates.",
            "A setup for many clients, with onboarding for each one, and a super admin view of usage."
          ]
        },
        {
          "kind": "paragraph",
          "text": "I also planned a dashboard for each role. Admins track logins per day, how many assessments people create, the share graded by AI, and the cost per assessment. Managers track team scores, the spread of scores and skill gaps. Teammates see their own score over time and their recent feedback."
        }
      ]
    },
    {
      "id": "one-result-three-people",
      "title": "One result, three people",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "One AI-scored result, three people reading it. The candidate asks: how did I do? The assessor asks: do I trust this score enough to stand behind it? The manager asks: is this helping my team?"
        },
        {
          "kind": "paragraph",
          "text": "The first prototypes made it clear that reporting was the real value, and stakeholders confirmed it. So I designed each view around that person's next decision, not around the data available. Above all three sits the admin, who sets the rules for each campaign."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-early-dashboard-1.jpg",
          "alt": "An early dashboard that shows assessments, metrics, candidates and skills as plain numbers.",
          "width": 1400,
          "height": 900,
          "caption": "An early dashboard, with numbers only. Later versions turned them into trends and skill breakdowns."
        }
      ]
    },
    {
      "id": "version-one",
      "title": "Version one: start simple, on purpose",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "My usual approach is to launch a first version with the priority features only, simple enough to use without help. More comes as the product grows with its users."
        },
        {
          "kind": "paragraph",
          "text": "In version one, an admin writes up to 15 questions, sets a time limit for each one, and sends the test. The candidate answers in a chat. The AI scores the answers."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-early-1.jpg",
          "alt": "An early Create Assessment flow in a modal, with a dark side rail listing four steps and a form for title, type, welcome message and thumbnail.",
          "width": 1400,
          "height": 900,
          "caption": "Before: the first create flow, in a modal"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-wizard-configure-1.jpg",
          "alt": "Create Assessment, Configure step: skills set by the admin shown in grey, settings for passcode, retakes and review, and anti-cheating options.",
          "width": 1400,
          "height": 900,
          "caption": "After: the full-page wizard"
        }
      ]
    },
    {
      "id": "key-design-decisions-in-version-one",
      "title": "Key design decisions in version one",
      "blocks": [
        {
          "kind": "heading",
          "text": "1. One wizard for every assessment",
          "id": "one-wizard-for-every-assessment"
        },
        {
          "kind": "paragraph",
          "text": "Creating an assessment takes four steps: Basic Information, Script, Configure and Scoping. The page saves as you go. I worked through seven rounds of this flow. It started as a modal with a dark side rail. But I knew the flow would grow: more settings, and settings inside settings. In a modal, that would get crowded, especially on small screens. So I gave it its own page, with a stepper at the top. That choice paid off later: the AI version fitted into the same wizard by changing one step."
        },
        {
          "kind": "heading",
          "text": "2. Three ways to add questions",
          "id": "three-ways-to-add-questions"
        },
        {
          "kind": "paragraph",
          "text": "Select a saved script, create one in place, or upload a text or Excel file from a template. Each question has its own time limit, and the footer counts the questions as you add them."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-wizard-script-1.jpg",
          "alt": "Create Assessment, Script step: four questions, each with its own time limit in minutes, and an Add Question button.",
          "width": 1400,
          "height": 900,
          "caption": "Each question gets its own time limit. The footer counts the questions as you add them."
        },
        {
          "kind": "heading",
          "text": "3. Admins set the rules, managers work inside them",
          "id": "admins-set-the-rules"
        },
        {
          "kind": "paragraph",
          "text": "Skill weights must add up to 100% . Next to every parameter is an \"Allow Edit\" box, so the admin decides what a manager can change in one assessment. In the wizard, locked skills show in grey with a short note: admins set skill parameters, and a change can need permission. Admins also choose which statistics the AI reports, from grammar mistakes and readability to tone, empathy and intent."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-config-1.jpg",
          "alt": "Configuration: skill weights that add up to 100%, anti-cheating and settings with Allow Edit boxes, and a list of statistics the AI can report.",
          "width": 1400,
          "height": 1080,
          "caption": "Skill weights add up to 100%. Allow Edit decides what a manager can change."
        },
        {
          "kind": "heading",
          "text": "4. Send by team structure or by email",
          "id": "send-by-team-structure-or-by-email"
        },
        {
          "kind": "paragraph",
          "text": "Scoping works in two ways. Internal teams pick a LOB, a role, a manager and teammates, then confirm the list of candidates. External hiring pastes or uploads candidate emails. After sending, a summary shows how many went out and how many failed, with a Try Again button for the failed ones."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-wizard-scope-1.jpg",
          "alt": "Create Assessment, Scoping step: dropdowns for line of business, role, manager and teammates, and a list of six candidates to select.",
          "width": 1400,
          "height": 900,
          "caption": "Scope by team structure: line of business, role, manager and teammates."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-sent-1.jpg",
          "alt": "Sending summary: 10 questions, 10 recipients, 7 sent and 3 failed, with a Try Again button.",
          "width": 1400,
          "height": 900,
          "caption": "After sending, failed invitations get a Try Again button."
        },
        {
          "kind": "heading",
          "text": "5. Tell candidates everything before they start",
          "id": "tell-candidates-everything-before-they-start"
        },
        {
          "kind": "paragraph",
          "text": "The instructions page lists what they need: a quiet space for about 15 minutes, a stable connection, and a headset with a microphone. It explains screen capture and the anti-cheating checks in plain words, and asks for consent before the test starts. During the test, a progress bar and a timer stay in view."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-instructions-1.jpg",
          "alt": "Candidate instructions for \"DoorDash: English language round\": what the candidate needs, how screen capture works, and a consent checkbox before Continue.",
          "width": 1400,
          "height": 900,
          "caption": "Candidates see what they need, and agree to the rules, before the test starts."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-chat-1.jpg",
          "alt": "A candidate taking a chat assessment: an AI question about a late food order, the candidate's reply, the next question, a progress bar at 2 of 10 and a timer.",
          "width": 1400,
          "height": 900,
          "caption": "The candidate answers in a chat, with progress and time always in view."
        },
        {
          "kind": "heading",
          "text": "6. Show the AI's working",
          "id": "show-the-ais-working"
        },
        {
          "kind": "paragraph",
          "text": "An AI score is only useful if the assessor can trust it. In the review screen, the AI underlines each mistake in the answer. A side panel lists every correction by type: punctuation, spelling (\"u\" to \"you\", \"Sory\" to \"Sorry\") and tense (\"is\" to \"was\"). The assessor can check a score in seconds, without reading every answer twice."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-review-1.jpg",
          "alt": "Assessor review: the candidate's answer with four mistakes underlined, a side panel listing each correction by type, and a skill breakdown.",
          "width": 1400,
          "height": 900,
          "caption": "The AI shows its working: every mistake underlined, every correction listed by type."
        },
        {
          "kind": "heading",
          "text": "7. Results that every role can read",
          "id": "results-that-every-role-can-read"
        },
        {
          "kind": "paragraph",
          "text": "Each assessment has a page with its candidates, their status, their score and a level, for example \" 85% , B2\". Each client sets its own levels for its own needs. The page also shows a completion ring and a skills breakdown. Each candidate has a history page. Reports filter by campaign, LOB, site and date, and can go out by email."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-stats-1.jpg",
          "alt": "Assessment results: three candidates with their status, attempted share, score and level, a 67% completion ring and a skills pie chart.",
          "width": 1400,
          "height": 900,
          "caption": "Each assessment shows its candidates, their scores and levels, and a skills breakdown."
        },
        {
          "kind": "heading",
          "text": "8. The states people skip",
          "id": "the-states-people-skip"
        },
        {
          "kind": "paragraph",
          "text": "An expired link or a missing permission gets a friendly page with an illustration and one clear way back. Empty tables and empty pages have their own designs, so nobody lands on a broken screen."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-error-1.jpg",
          "alt": "An error page with an illustrated mailbox: \"Oops! The link either expired or you don't have permission\", and a Go Back button.",
          "width": 1400,
          "height": 900,
          "caption": "An expired link gets a friendly page and one clear way back."
        }
      ]
    },
    {
      "id": "the-idea-i-kept-bringing-back",
      "title": "The idea I kept bringing back",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "While I designed the version one screens, I kept looking at the create flow. Admins had to enter every question and answer by hand. Any standard AI model could do that work."
        },
        {
          "kind": "paragraph",
          "text": "So I proposed a different model. Give the AI a story, a scenario, as the evaluation. The AI makes the questions, with some randomness, so the test is not the same every time. It can also follow up on the candidate's previous answer, to test the tagged skills from more than one side."
        },
        {
          "kind": "paragraph",
          "text": "In a call, I asked our senior director of development, politely, if we could build it. I gave two reasons. The test would be more dynamic. And without the load of typing every question, more teams would use the product. At the time, he did not see enough in it to change the plan."
        },
        {
          "kind": "paragraph",
          "text": "Then an internal client came to us with the exact same requirement. Our Wellness team wanted a tool that could run as much on its own as possible, for their health and wellness campaigns. That changed the conversation, and we built it."
        }
      ]
    },
    {
      "id": "research",
      "title": "Research: what the Wellness team needed",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I spoke with the leader of Wellness at TaskUs. I asked how she used the assessment tools on the market, and what she was actually looking for."
        },
        {
          "kind": "paragraph",
          "text": "One thing she said stayed with me. She wanted the context for every field on the form itself, while she created an assessment. That made sense. We cannot expect every user to know everything. So each field carries its own brief: how it works, and what the outcome will be."
        },
        {
          "kind": "paragraph",
          "text": "She also wanted AI help at every step, from writing the scenario to configuring the assessment, so the user never feels lost. Her idea of simplicity through an AI assistant changed how the AI version came in. For her team, we also split scenario creation into more steps, so each step asks for one thing."
        }
      ]
    },
    {
      "id": "version-two",
      "title": "Version two: write the scenario, not the questions",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The update notes in the file list the changes in five lines. \"Mock Call\" became a new type in step 1. Step 2 picks a scenario instead of a script, and shows a transcript instead of a question list. Scenario setup replaced script creation, with a test call. Upload became optional. Then came the candidate's side of the call."
        },
        {
          "kind": "heading",
          "text": "1. Describe the situation in plain words",
          "id": "describe-the-situation-in-plain-words"
        },
        {
          "kind": "paragraph",
          "text": "A scenario has a name, a call type (inbound or outbound), an AI voice, a language and a short setup: the scenario, the customer's role and a backstory. For example: \"The Rainy Day. Role: Annoyed Rider.\" The rider was on a ride-hail trip in Austin when a heavy rainstorm hit, and their autonomous car has stopped in the street."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-scenarios-1.jpg",
          "alt": "A scenarios list with two scenarios, \"The Rainy Day\" and \"Sales follow-up call\", showing call type, AI voice, language and who created each one.",
          "width": 1400,
          "height": 900,
          "caption": "Scenarios, each with a call type, an AI voice and a language."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-scenario-select-1.jpg",
          "alt": "Create Assessment, Scenario step: \"The Rainy Day\" picked, with tags for inbound call, voice and language, its setup text, and a Start Simulation button.",
          "width": 1400,
          "height": 900,
          "caption": "The admin describes the situation in plain words, then tests it with Start Simulation."
        },
        {
          "kind": "heading",
          "text": "2. Test the call before any candidate does",
          "id": "test-the-call-before-any-candidate-does"
        },
        {
          "kind": "paragraph",
          "text": "Start Simulation turns the admin into the agent. The AI customer speaks, and the transcript builds live on the screen. Then the admin can restart, duplicate and edit, or save. Nobody has to guess how a scenario will behave."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-simulation-1.jpg",
          "alt": "A test call: the scenario setup above a live transcript between the AI customer and the admin acting as the agent, with Restart and Duplicate and Edit buttons.",
          "width": 1400,
          "height": 900,
          "caption": "A test call: the AI customer speaks, and the transcript builds live."
        },
        {
          "kind": "heading",
          "text": "3. Show what the AI is doing",
          "id": "show-what-the-ai-is-doing"
        },
        {
          "kind": "paragraph",
          "text": "A voice call has nothing on screen to watch, so a small status chip shows the AI's state: Idle, Listening, Understanding, Speaking or On Hold. The person on the call always knows whose turn it is."
        },
        {
          "kind": "heading",
          "text": "4. Make the mock call feel like a call",
          "id": "make-the-mock-call-feel-like-a-call"
        },
        {
          "kind": "paragraph",
          "text": "The candidate sees the scenario (if the admin allows it), the status chip and the live transcript. They can put the customer on hold, resume, and end the call, as they would on the floor."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-call-1.jpg",
          "alt": "A candidate on a mock call: the scenario, a Speaking status chip, the AI customer's first message, and Put on Hold and End Call buttons.",
          "width": 1400,
          "height": 900,
          "caption": "On the call, a status chip shows the AI's state."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-call-2.jpg",
          "alt": "The same mock call on hold: an On Hold status chip, three messages in the transcript, and Resume Call and End Call buttons.",
          "width": 1400,
          "height": 900,
          "caption": "The candidate can put the customer on hold and resume, as they would on the floor."
        },
        {
          "kind": "heading",
          "text": "5. Skills that match the test",
          "id": "skills-that-match-the-test"
        },
        {
          "kind": "paragraph",
          "text": "For a mock call, the skills change from grammar and spelling to the parts of a good call: opening and greeting, acknowledging the issue, empathy and assurance, resolution, and closing with next steps. The same rule applies: the weights add up to 100% ."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-configure-1.jpg",
          "alt": "Configure step for a mock call: call-handling skills with weights that add up to 100%, anti-cheating options, and a setting to show the scenario during the call.",
          "width": 1400,
          "height": 900,
          "caption": "For a mock call, the skills become the parts of a good call."
        },
        {
          "kind": "heading",
          "text": "6. The AI writes the feedback questions too",
          "id": "the-ai-writes-the-feedback-questions-too"
        },
        {
          "kind": "paragraph",
          "text": "The admin writes the scenario, and the AI writes the evaluation questions from it. Results get a second tab, \"Feedback by Question\". Each question gets a score out of 10 and one line on why. For example: \"Did the agent acknowledge that the rider felt unsafe before solving the problem?\" The tab only shows when the evaluation has feedback questions."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-feedback-1.jpg",
          "alt": "The Feedback by Question tab: three AI-written evaluation questions, each with a score out of 10 and one line on why, next to completion and skills charts.",
          "width": 1400,
          "height": 900,
          "caption": "The AI writes the evaluation questions from the scenario, then scores each one with a reason."
        },
        {
          "kind": "heading",
          "text": "7. A results page built for coaching",
          "id": "a-results-page-built-for-coaching"
        },
        {
          "kind": "paragraph",
          "text": "Each mock call gets its own results page. Three scores sit at the top: communication, problem solving and customer empathy. Below them are the call recording on a timeline, and the full transcript with time stamps. A summary lists where the agent earned points and where they lost them. Coaching tips close the page, so the next step is always clear."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-results-1.jpg",
          "alt": "Mock Call Training Results: scores for communication, problem solving and customer empathy, a call recording timeline, the transcript with time stamps, a performance summary and coaching tips.",
          "width": 1400,
          "height": 1376,
          "caption": "Mock call results: three scores, the recording, the transcript, and coaching tips."
        },
        {
          "kind": "heading",
          "text": "8. One dashboard for two kinds of test",
          "id": "one-dashboard-for-two-kinds-of-test"
        },
        {
          "kind": "paragraph",
          "text": "The analytics page filters by campaign and by product type. When you look at all types together, the skills chart greys out. It comes back when you pick one type, because a language test and a mock call do not measure the same skills."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/voiceai-dashboard-1.jpg",
          "alt": "An analytics dashboard filtered to EvaluateUs: assessment adoption and creation charts, cards for assessments, users, scripts and attempts, and a skills pie chart.",
          "width": 1400,
          "height": 900,
          "caption": "One dashboard for both kinds of test, filtered by product type."
        }
      ]
    },
    {
      "id": "from-design-to-build",
      "title": "From design to build",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I left notes for developers inside the file, next to the screens they describe. For example: when a simulation starts, scroll to the scenario picker. Only the transcript scrolls, not the whole page. The footer stays at the bottom. \"Select all\" has three states: all, some and none. The back button only shows for admins who came from the candidate list."
        },
        {
          "kind": "paragraph",
          "text": "To get the full context of the application, I also wrote 13 points for the team, from Ping sign-in for internal users to resending a link to one candidate."
        },
        {
          "kind": "paragraph",
          "text": "The developers built the scenario builder straight from the design architecture I set up. Then I tested it from the UI side and improved it. The builder grew to eight steps for the Wellness team: an overview, AI and human roles with objectives and non-negotiable rules, a session flow in phases, a persona builder, if-else behaviour rules, feedback scoring, a summary, and publish. Sliders tune the AI customer's tone, impatience, starting mood, difficulty and age group."
        }
      ]
    },
    {
      "id": "craft",
      "title": "Craft",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "EvaluateUs uses one type family, Inter, with a short scale: 24, 20 and 16 px for headings, and 16, 14 and 12 px for body text. Components carry their states: step status (completed, current, skipped and upcoming), navigation (expanded and collapsed), menu items (default, hover, selected and disabled), and assessment cards tagged by type. EvaluateUs also got its own theme, so TaskUs could sell it to external clients. It was built to WCAG 2.2 AA throughout."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/evaluateus-list-1.jpg",
          "alt": "A grid of assessment cards, each with an abstract thumbnail, a title such as \"DoorDash: English language round\", its status and date, and a Script or VoiceAI tag.",
          "width": 1400,
          "height": 900,
          "caption": "Assessment cards, tagged by type."
        }
      ]
    },
    {
      "id": "outcome",
      "title": "Outcome",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Agents who took EvaluateUs assessments became 17% more accurate in their knowledge of the client campaign."
        },
        {
          "kind": "paragraph",
          "text": "The first version went live in December 2025, and the AI scenario version went into testing in February 2026. Both went live, one after the other, for different clients. The Wellness team got the tool they asked for: one that runs as much on its own as possible."
        }
      ]
    },
    {
      "id": "what-i-learned",
      "title": "What I learned",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Being early is not the same as being wrong. The scenario idea made sense from the start, but the business needed a reason to build it. When the reason came, the product was ready, because the first version left room for it. The four-step wizard took the AI version by changing one step, not by starting again."
        },
        {
          "kind": "paragraph",
          "text": "Ask with the user's cost in mind. I did not ask for AI because it was new. I asked because typing every question is a load on the people who use the product, and a lighter load brings more users."
        },
        {
          "kind": "paragraph",
          "text": "Good ideas also come from the people you design for. The Wellness leader's idea of context on every field and AI help at every step made the AI version simpler than my first plan."
        }
      ]
    }
  ]
};
