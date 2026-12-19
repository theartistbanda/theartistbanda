// Fixed case-study content sourced from https://dipeshgurav.com/case-job-desk
import type { StudyContent } from "./maestro";

export const study: StudyContent = {
  "source": "https://dipeshgurav.com/case-job-desk",
  "title": "Job Desk (Built with AI) : four agents do the legwork, I make the calls",
  "name": "Job Desk (Built with AI)",
  "subtitle": "Four AI agents do the legwork of my job search, I make the calls",
  "context": "Selected projects",
  "intro": "Job Desk is the tool I designed and built for my own job search in the UK. It is one web page with a shared database , and four AI agents read and write it. One agent finds and scores roles. One writes an application pack for each role I choose. One keeps my tracker true to my inbox. One reads the two job boards the others cannot reach, in my own browser .",
  "facts": [
    {
      "label": "Role",
      "detail": "Designer and builder, working alone: the problem, product and interaction design, the data model, the rules for each agent, testing in real use and every change after it. Claude wrote the code and the agent instructions to my brief."
    },
    {
      "label": "Team",
      "detail": "Me, with Claude as my engineering pair. No other designers or developers."
    },
    {
      "label": "Timeline",
      "detail": "First version on 20 October 2026. Changed in use until 26 November 2026, and still in use."
    },
    {
      "label": "Platform",
      "detail": "One web page, published as a Claude artifact with a shared database. It works in the browser, in its own window and on my phone."
    },
    {
      "label": "Agents",
      "detail": "Four, each one a scheduled task in Claude with its own instructions: lead scout, application packs, tracker sync, and board check in Chrome"
    },
    {
      "label": "Data",
      "detail": "More than 15 job boards, employer hiring systems and job alert sources; Gmail, read only; my CV and a factual record of my work"
    },
    {
      "label": "Status",
      "detail": "Live and in use. Private, because it holds my applications."
    }
  ],
  "cover": {
    "src": "https://dipeshgurav.com/assets/jobdesk-hero-poster.webp",
    "alt": "Four AI agents do the legwork of my job search, I make the calls",
    "width": 1600,
    "height": 900,
    "caption": "Walkthrough with sample data: the Leads list, a pack, the tracker, Insights, then Run now on the Agents tab.",
    "video": "https://dipeshgurav.com/assets/jobdesk-hero.mp4"
  },
  "resources": [],
  "sections": [
    {
      "id": "the-brief",
      "title": "The brief",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "In October 2026 I was looking for my next senior or lead product design role in the UK. The work was everywhere. Roles sat on LinkedIn, Welcome to the Jungle, Totaljobs, Wellfound and many company career pages. Replies came to two inboxes. My tracker was a spreadsheet with 127 rows, and my leads were in another sheet."
        },
        {
          "kind": "paragraph",
          "text": "Each good application took the same steps. Read the listing. Find the real form behind the job board. Check the size of the company. Tailor the CV. Answer every question in my own words, with facts I can stand behind. Then remember to follow up ten days later."
        },
        {
          "kind": "paragraph",
          "text": "None of this is hard. All of it takes time, and the time goes to admin instead of to the applications that matter. I wanted a tool that does the legwork and leaves every decision to me."
        }
      ]
    },
    {
      "id": "the-limits-i-wrote-first",
      "title": "The limits I wrote first",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Before I designed a screen, I wrote down what the agents must never do:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Never submit an application. They prepare. I press submit.",
            "Never send an email. Gmail is read only: no sending, replying, drafting, labelling or deleting.",
            "Never change a decision I made. A status I chose, a note I wrote, pack text I edited and the platform I applied through all stay as I left them.",
            "Never guess a number. A team size needs a source. A claim about my work must come from my factual record.",
            "Never stop to ask. When something is unclear, take the most reasonable reading, carry on, and write the assumption down."
          ]
        },
        {
          "kind": "paragraph",
          "text": "These limits sit at the top of every agent's instructions. They also made the rest of the design simpler. When the agents can only prepare, the interface only has to help me decide."
        }
      ]
    },
    {
      "id": "how-the-desk-fits-together",
      "title": "How the desk fits together",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Job Desk is one page with five tabs: Leads, Packs, Tracker, Insights and Agents. Behind it is one database with five parts: leads, packs, applications, the run log and the settings. The agents and I read and write the same data, so a change shows on my laptop and my phone at the same time."
        },
        {
          "kind": "paragraph",
          "text": "Every role runs the same loop"
        },
        {
          "kind": "paragraph",
          "text": "Find"
        },
        {
          "kind": "paragraph",
          "text": "Agents 1 and 4"
        },
        {
          "kind": "paragraph",
          "text": "Score"
        },
        {
          "kind": "paragraph",
          "text": "Fit and team size"
        },
        {
          "kind": "paragraph",
          "text": "Prepare"
        },
        {
          "kind": "paragraph",
          "text": "Agent 2 writes the pack"
        },
        {
          "kind": "paragraph",
          "text": "Apply"
        },
        {
          "kind": "paragraph",
          "text": "Me, and only me"
        },
        {
          "kind": "paragraph",
          "text": "Track"
        },
        {
          "kind": "paragraph",
          "text": "Agent 3 reads the inbox"
        },
        {
          "kind": "paragraph",
          "text": "next Run now"
        },
        {
          "kind": "paragraph",
          "text": "back to Find"
        },
        {
          "kind": "paragraph",
          "text": "Each agent has one job:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Agent — Its job — It reads — It writes",
            "1. Lead scout — Finds new roles, scores them, and queues the best three for packs, small teams first — Job alert emails, job boards and employer hiring systems — Leads",
            "2. Application packs — Writes a pack for each role I mark with Prep pack, up to six in a run — The real listing, the employer's form and my factual record — Packs",
            "3. Tracker sync — Keeps the tracker true to my inbox, and flags follow-ups — Gmail, read only — Applications, and a lead's status when I applied",
            "4. Board check in Chrome — Reads Totaljobs results and my Welcome to the Jungle matches, which the cloud agents cannot reach — My own Chrome, read only — Leads"
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-narrow-1.jpg",
          "alt": "Job Desk in a narrow window: the header and counts stack, the filters wrap onto two lines, and below them sit the green Small teams tile and an applied lead card.",
          "width": 1176,
          "height": 1764,
          "caption": "The same desk in a narrow window: the layout stacks for a phone."
        }
      ]
    },
    {
      "id": "how-it-changed-in-use",
      "title": "How it changed in use",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I built the first version on 20 October. Then I used it for real applications, and each change started with something I needed while I worked."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "When — What I needed — What changed",
            "20 Oct — One desk, with agents, for my whole job search — The page, the database and Agents 1 to 3. My 127 tracker rows and 49 scored leads came in from the spreadsheets. The first packs and the first inbox sync ran the same evening.",
            "20 Oct — Small teams first — Team size on every lead, with its source. A Small teams tile and filter. Agent 1 queues small teams first.",
            "Week 1 — To read a long pack without losing my place in the list — Two panes: the pack list and the open pack scroll on their own, and the page stays still.",
            "Week 1 — Job Desk in its own window, like an app — It opens as its own window from Chrome or Safari, and stays in step with my phone.",
            "21 Oct — My new CV in the agents' hands — The new CV went into the settings. It fixed five conflicts with my factual record, and the factual record still wins wherever the two disagree.",
            "22 Oct — To know why most links went to Ashby — The job board stays the main link, and the employer's form becomes an extra source. Apply buttons follow my preferred platform order.",
            "22 Oct — To see which platforms bring replies — The tracker records where I applied apart from the employer's hiring system. Insights shows replies and reply times for each platform.",
            "22 Oct — To check the boards the cloud agents cannot open — Agent 4 reads Totaljobs and Welcome to the Jungle in my own Chrome, slowly and read only.",
            "27 Oct — To run the agents when I sit down to work on jobs, not on a timer — Every agent runs only when I press Run now.",
            "2 Nov — Packs in the same plain style as the rest of my writing — Agent 2 writes every pack in Simplified Technical English (ASD-STE100), at about 80%.",
            "26 Nov — To close jobs that are no longer live, from any status — Not interested and Expired, from a lead or its pack, with Restore."
          ]
        }
      ]
    },
    {
      "id": "designing-the-desk",
      "title": "Designing the desk",
      "blocks": [
        {
          "kind": "heading",
          "text": "1. One row per job, wherever it is listed",
          "id": "one-row-per-job"
        },
        {
          "kind": "paragraph",
          "text": "The same role often shows on four or five sites, and many roles are posted again and again. Each lead has a key made from the company and the job title. So a repost updates the same row: last seen, times seen, and one more source link. The main button names the platform it opens, chosen by my preferred order. An \"Also on\" line lists the other places."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-leads-1.jpg",
          "alt": "The Leads tab: a green Small teams tile, a status filter, and lead rows with a fit score, team size, a why line, a gaps line, a main platform button and an \"Also on\" list.",
          "width": 1600,
          "height": 946,
          "caption": "One row per job, with the main platform button and every other place it is listed."
        },
        {
          "kind": "heading",
          "text": "2. A score that explains itself",
          "id": "a-score-that-explains-itself"
        },
        {
          "kind": "paragraph",
          "text": "Every lead gets three scores from 1 to 5: skills, level and practicality. Fit is out of 10. Skills carry half the weight, and level and practicality a quarter each. Under the score, one line says why the role fits, tied to a named project of mine. One more line names the real risk. A confidence label says where the facts came from: High for the employer's own listing, Medium for a board summary, Low for a short snippet."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-lead-1.jpg",
          "alt": "One lead up close: fit out of 10 with scores for skills, level and practicality, a line on why it fits, a line on the risk, a confidence label, the team size with its source, and buttons to mark it not interested or expired.",
          "width": 1600,
          "height": 552,
          "caption": "Each score says why the role fits, names the real risk, and shows where the facts came from."
        },
        {
          "kind": "heading",
          "text": "3. Small teams first, with evidence",
          "id": "small-teams-first"
        },
        {
          "kind": "paragraph",
          "text": "I wanted small teams first. Small means about 200 people or fewer, a first, founding or only designer role, or a design team of five or fewer. Every team size comes with its source and the date of the check, because a guessed headcount is worse than none. A green tile at the top of Leads shows the open small-team roles that score 8 or more, with one tap to show only those."
        },
        {
          "kind": "heading",
          "text": "4. Everything for one application in one place",
          "id": "everything-for-one-application"
        },
        {
          "kind": "paragraph",
          "text": "A pack holds every question from the employer's real form, each with a drafted answer and the character limit, where the form has one. It also holds a cover letter, a LinkedIn note and a follow-up message, CV tweaks, evidence and interview prompts. Flags at the top list what the agent could not check, for example a form behind a sign-in. The pack list and the open pack scroll on their own. Edits save in place, and no agent writes over text I changed."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-pack-1.jpg",
          "alt": "The Packs tab in two panes: a list of packs on the left with a closed group at the bottom, and an open pack on the right with flags, apply buttons and form questions with drafted answers and character limits.",
          "width": 1600,
          "height": 946,
          "caption": "A pack: the real form's questions with drafted answers, and flags for what the agent could not check."
        },
        {
          "kind": "heading",
          "text": "5. Know where replies come from",
          "id": "know-where-replies-come-from"
        },
        {
          "kind": "paragraph",
          "text": "A job board is where a role is listed. A hiring system, such as Ashby or Greenhouse, is the software behind the employer's own form. They are different things, so the tracker records both. Each row shows the employer's system, with a \"via\" line for the board I applied through when it differs. Insights then shows, for each platform, how many applications I sent, how many got a reply, how many went to a next stage, and the typical time to a reply."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-tracker-1.jpg",
          "alt": "The Tracker tab: a strip of counts, a box for an unfinished application, then applications with the company, role, the employer's hiring system with a line saying which board was used, the inbox, dates, a status menu and the next action.",
          "width": 1600,
          "height": 824,
          "caption": "The tracker keeps where I applied apart from the employer's hiring system (sample data)."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-insights-1.jpg",
          "alt": "The Insights tab: a table of platforms with applications sent, replies, next stages and typical reply time.",
          "width": 1600,
          "height": 919,
          "caption": "Insights: sent, replied, next stage and typical reply time, for each platform (sample data)."
        },
        {
          "kind": "heading",
          "text": "6. A way out, and a way back",
          "id": "a-way-out-and-a-way-back"
        },
        {
          "kind": "paragraph",
          "text": "Any job, in any status, can be marked Not interested or Expired, from its row or from its pack. Restore puts it back to the status it had before. When I mark an applied job Expired, its tracker row closes too. That happens only while the row is still open: waiting for a reply, or not yet submitted. Restore opens it again. Closed packs move to the bottom of the list and drop out of the counts. The tracker agent now leaves marked jobs alone, so a late email cannot undo my choice."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-mark-before-1.jpg",
          "alt": "The Leads tab filtered to Applied: two applied jobs, Quillstone Pay and Kestrelway Travel, each with options to mark it not interested or expired. The header shows 4 packs ready.",
          "width": 1600,
          "height": 878,
          "caption": "Before: two applied jobs"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-mark-after-1.jpg",
          "alt": "The same view after Kestrelway Travel was marked Expired: only Quillstone Pay is left, and the header and the Packs tab now show 3 packs.",
          "width": 1600,
          "height": 878,
          "caption": "After: Kestrelway Travel marked Expired"
        }
      ]
    },
    {
      "id": "designing-the-agents",
      "title": "Designing the agents",
      "blocks": [
        {
          "kind": "heading",
          "text": "1. Clear lines between the agents",
          "id": "clear-lines-between-the-agents"
        },
        {
          "kind": "paragraph",
          "text": "Each agent owns its own work. Agent 1 reads job alerts, and Agent 3 reads replies to my applications, so neither reads the other's email. Only Agent 2 writes packs. Agents can reopen a job that an agent closed, but never one that I marked. When two agents could touch the same thing, the instructions say who wins."
        },
        {
          "kind": "heading",
          "text": "2. Facts come from one record",
          "id": "facts-come-from-one-record"
        },
        {
          "kind": "paragraph",
          "text": "The agents write in my name, so they must not invent. My profile in the database holds my CV text, a factual record that overrides the CV, my projects, my writing voice, standard answers and the people I already know. To change a fact, I change it in one place, not in four sets of instructions. Every agent also follows the same style rules: UK English, plain words, no em dashes and no emojis."
        },
        {
          "kind": "heading",
          "text": "3. Every run shows its working",
          "id": "every-run-shows-its-working"
        },
        {
          "kind": "paragraph",
          "text": "Each run writes one entry to the run log: its counts, what it did, and every assumption it made. A scout run notes which sources failed, which roles it dropped and why. An agent messages me only when something matters: a strong new lead, a next step from an employer, a follow-up that is due, or a problem. It is the same idea I used in EvaluateUs: show the AI's working, so a person can check it."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jobdesk-agents-1.jpg",
          "alt": "The Agents tab: four agent cards, each with what it does, a note that it runs only when Run now is pressed, a Run now button, and the start of its last run summary.",
          "width": 1600,
          "height": 946,
          "caption": "Run now for each agent, and a note on what its last run did and assumed."
        },
        {
          "kind": "heading",
          "text": "4. A browser agent with good manners",
          "id": "a-browser-agent-with-good-manners"
        },
        {
          "kind": "paragraph",
          "text": "Two boards were closed to the cloud agents. Welcome to the Jungle shows jobs only as matches to a signed-in user, and Totaljobs blocks automated readers. So Agent 4 reads them in my own Chrome. On the first check, job pages opened too fast, and Totaljobs blocked my browser for a while. So I wrote strict rules. At most six result pages a run, 15 seconds apart. Never a job page. Never a script that calls the site. On Welcome to the Jungle it reads only the matches list, because opening a job marks the match as seen. It never signs in, clicks Apply or changes a setting."
        },
        {
          "kind": "heading",
          "text": "5. I set the pace",
          "id": "i-set-the-pace"
        },
        {
          "kind": "paragraph",
          "text": "At first the agents ran on a schedule: the scout twice a week, packs every morning, the inbox sync every evening and the board check on weekdays. I wanted them to work when I work on jobs, not on a timer. So since 27 October, every agent runs only when I press Run now. Each agent starts from its own last run, with a small overlap, so a long gap misses nothing. After one gap of 19 days, the board check simply read the whole window."
        }
      ]
    },
    {
      "id": "what-broke",
      "title": "What broke, and what I changed",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Real use found the weak spots quickly."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Sources fail. In the first scout run, one job data source failed on every call. Later, the page reader hit its rate limit and once ran out of credits halfway through a run. Now an agent tries a failing source once, uses the next source, and says so in the log.",
            "Runs overlap. Twice, two runs of the same agent worked at the same time. Every write carries the version it read, so a run cannot overwrite a newer change. A run that finds the work already done writes nothing and says why.",
            "One agent cannot start another. Agent 4 is meant to start Agent 2 when it queues a strong lead, but a permission check stops that. I left it as it is. Queued leads wait for my next Run now, so nothing starts without me."
          ]
        }
      ]
    },
    {
      "id": "how-i-built-it",
      "title": "How I built it",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I designed Job Desk and built it with Claude, in conversation. I set the product: the limits, who does what, the data model, the statuses and how each screen behaves. Claude wrote the page code and the agent instructions to that brief. I tested each version with real applications, found what was wrong, and asked for the next change."
        },
        {
          "kind": "paragraph",
          "text": "The stack is small on purpose:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "The page: one HTML file published as a Claude artifact, with a database that the page and the agents share.",
            "The agents: four scheduled tasks in Claude. Each has written instructions, the tools it may use, and a Run now button on the Agents tab.",
            "The connections: Gmail (read only for the agents), Firecrawl to read web pages, a job listings source, and Claude in Chrome for Agent 4.",
            "No server and no deploy pipeline. A new version goes live when it is published, on desktop and on my phone."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Writing an agent's instructions turned out to be interaction design. Each set says what to read, what to write, what to leave alone, when to speak and how to report. The clearer the brief, the less the agent has to guess."
        }
      ]
    },
    {
      "id": "outcome",
      "title": "Outcome",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "On 26 November 2026, Job Desk held:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "195 roles, found, scored and kept in one list, each with a reason, a risk and a source.",
            "More than 70 application packs, each written from the employer's real listing, and from the form itself wherever it could be read.",
            "58 applications sent from Job Desk leads. I pressed submit on each one myself. No agent can.",
            "44 logged agent runs, each with its counts and its assumptions.",
            "One tracker for the 127 older applications and every new one, kept true to my inbox."
          ]
        },
        {
          "kind": "paragraph",
          "text": "A job search session now starts on one page. I press Run now, read the new leads, open a pack, apply, and mark what is done."
        }
      ]
    },
    {
      "id": "other-things-i-built-alone",
      "title": "Other things I built alone",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Job Desk is not a one-off."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Job App Assistant . A live AI web app that I designed, coded and deployed alone in one session, with Node.js and the Claude API. It taught me where the back room of an AI product is. Job Desk goes further: four agents, a shared database, and a page that changes as I use it.",
            "This website. I build and ship dipeshgurav.com myself. I brief Claude Code in VS Code, check each change on a Vercel preview, and merge it when it is right.",
            "Pattern Desk . A seven-day market pattern board for India, the UK and the USA, with data from Twelve Data and Alpha Vantage."
          ]
        }
      ]
    },
    {
      "id": "what-i-learned",
      "title": "What I learned",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Design the limits before the features. The first thing I wrote was what the agents must never do. Those limits made every screen simpler, because the desk only has to help me decide. When I can undo every choice, and no agent can undo it for me, I trust the agents with more of the legwork."
        },
        {
          "kind": "paragraph",
          "text": "An agent's instructions are a design file. They decide what the agent reads, what it changes, what it leaves alone and when it speaks. A vague line in the instructions becomes a vague result on the screen. So I write them with the same care as a user flow."
        },
        {
          "kind": "paragraph",
          "text": "Being the user is the fastest research. Every change in the table above started on a day when I needed something while I applied for a real job. I felt each gap the day it appeared, and the fix often went live the same day."
        }
      ]
    }
  ],
  "introNotes": [
    "The agents prepare. I decide. No agent can submit an application or send an email, and no agent runs until I press Run now. I designed and built it alone, with Claude as my engineering pair, and I kept changing it for five weeks as I used it. It is my clearest example of working as a design engineer: the product, the interface, the data model and the rules for each agent, all from one person."
  ]
};
