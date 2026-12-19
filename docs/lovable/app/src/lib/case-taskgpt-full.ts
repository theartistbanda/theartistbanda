// Fixed case-study content sourced from https://dipeshgurav.com/case-taskgpt-full
import type { StudyContent } from "./maestro";

export const study: StudyContent = {
  "source": "https://dipeshgurav.com/case-taskgpt-full",
  "title": "TaskGPT case study: the AI that works inside the call",
  "name": "TaskGPT",
  "subtitle": "An enterprise AI suite for agents on live customer calls, from research to developer handover.",
  "context": "TaskUs",
  "intro": "TaskGPT is the AI suite I designed at TaskUs for agents on live customer calls, and for the people who set up, measure and improve the AI behind them. I was the only designer , from research to developer handover. All 11 products and 7 Chrome extensions shipped and went live, across 14 countries, as part of a TaskUs product suite used by around 35,000 people a day . Call-handling time fell 20%, and operating costs fell 20%. The first TaskGPT chatbot, later named AssistAI, drove the first, fast drop, and AuthorAI and the extensions added to it.",
  "facts": [
    {
      "label": "Role",
      "detail": "Lead Product Designer: the principal designer on all TaskUs products, and the only designer on TaskGPT"
    },
    {
      "label": "Team",
      "detail": "TaskUs Digital IT, about 35 people: an SVP, a senior director, a development manager, a product manager, testers, front-end, back-end, automation and AI engineers, DevOps, and me"
    },
    {
      "label": "Company",
      "detail": "TaskUs"
    },
    {
      "label": "Time",
      "detail": "2022 to 2025"
    },
    {
      "label": "Business model",
      "detail": "Multi-tenant: owned by TaskUs and sold to client companies on subscription"
    },
    {
      "label": "Scope",
      "detail": "11 products and 7 Chrome extensions, all live, across setup, daily use, measurement and safety"
    },
    {
      "label": "Clients",
      "detail": "DoorDash, MoneyLion, FedEx, Turo, Vivid Seats, Vista Print, Black & Decker, CWT, Netflix, Zoom, Adidas and Meta, among others"
    },
    {
      "label": "Integrations",
      "detail": "Zendesk and Kustomer, plus a floating widget for almost any website"
    },
    {
      "label": "AI in the designs",
      "detail": "OpenAI, Google PaLM 2, Meta Llama 2, Amazon Bedrock, Anthropic as the backup engine, and a Pinecone vector database for retrieval-augmented generation (RAG)"
    },
    {
      "label": "Accessibility",
      "detail": "WCAG 2.2 AA"
    }
  ],
  "cover": {
    "src": "https://dipeshgurav.com/assets/taskgpt-hero-poster.webp",
    "alt": "An enterprise AI suite for agents on live customer calls, from research to developer handover.",
    "width": 1600,
    "height": 1000,
    "caption": "TaskGPT AI observability and Dashboard",
    "video": "https://dipeshgurav.com/assets/taskgpt-hero.mp4"
  },
  "resources": [
    {
      "href": "https://techcrunch.com/2025/11/30/chatgpt-launched-three-years-ago-today",
      "label": "ChatGPT launch (opens in a new tab)"
    }
  ],
  "sections": [
    {
      "id": "part-1",
      "title": "Part 1 TaskGPT, the whole suite",
      "blocks": []
    },
    {
      "id": "the-ai-that-works-inside-the-call",
      "title": "The AI that works inside the call",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Much of it ran as a Chrome extension inside the tool agents already used, so help arrived in the same window as the conversation. Seven Chrome extensions took TaskGPT into the tools teams already used: the browser, Zendesk and Kustomer."
        }
      ]
    },
    {
      "id": "the-problem-and-the-people",
      "title": "The problem and the people",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "My first job was in a call centre, so I know what a mid-call tab switch costs: a pause the customer hears. Before TaskGPT, agents did this work by hand. They kept several portals, sheets and documents open, and searched them during the call for the right answer."
        },
        {
          "kind": "paragraph",
          "text": "TaskUs serves many Fortune 500 tech companies, and each one asks for something different. Every client has its own product, its own after-sales service, and its own rules for refunds and returns. Each one also has its own picture of the solution. One multi-tenant product had to serve all of them."
        },
        {
          "kind": "paragraph",
          "text": "The business watched three things:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Average handling time (AHT). Time on calls ties directly to the business TaskUs does with each client.",
            "Quality and accuracy. How clearly the agent explained the solution.",
            "Upsell and savings. Where agents could sell more, and where they could save the client money."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Most requests came from campaign managers inside TaskUs, on behalf of their clients. The next section shows how a request became a product."
        },
        {
          "kind": "paragraph",
          "text": "TaskGPT had to serve eight groups of people, and each group had a different next decision."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Who — What they need to decide — Where they work in TaskGPT",
            "Agents (teammates) on calls, chats and tickets — What do I tell this customer, now? — AssistAI, AuthorAI, Home Page, and the TaskGPT, TranslateBuddy, Deepfake Detection and Productivity Tracker extensions",
            "Team leads and managers — Is my team using the AI, and does it help? — TaskGPT Dashboard, Reports",
            "Operations managers — Which campaigns use it, and at what cost? — Observability, TaskGPT Dashboard",
            "Reviewers and AI operations — Was this answer acceptable? If not, why? — Observability",
            "Client content managers and operations managers (knowledge owners) — What is missing or wrong in the knowledge? — KnowledgeBase Utility, Chatbotify",
            "Admins — Which model, which rules, and is the service up? — Chatbotify, BCP, Agentic AI, Home Page settings",
            "Content moderators — Does this content break a policy, and how do I stay well while I review it? — Shield, Shield Co-Pilot, Deepfake Detection",
            "Sales teams preparing for client meetings — What does each client document say about this topic? — Document Search"
          ]
        }
      ]
    },
    {
      "id": "how-a-request-became-a-product",
      "title": "How a request became a product",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I was the only designer in TaskUs Digital IT, a team of about 35 people. Our direct clients were the campaign managers inside TaskUs. Each of them runs teams for an outside client, a \"logo\" in TaskUs terms, such as Meta."
        },
        {
          "kind": "list",
          "ordered": true,
          "items": [
            "A logo needs something in content moderation, customer handling or other operations, and tells its campaign manager.",
            "If IT can automate the work, secure it or make it faster, the campaign manager takes it to our SVP or directors.",
            "In the first calls, the director, the managers and I write the business requirement document (BRD), with our first ideas and a timeline.",
            "I research the stakeholders, competitors, the market, existing solutions, and what we can build.",
            "I turn the research into personas and high-fidelity wireframes on the TaskGPT design system, then a prototype.",
            "Usability tests shape the MVP.",
            "After launch, live users send regular feedback, and we plan the improvements into sprints."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Requirements could change overnight, and now and then the whole scope changed. I worked so that a late change did not stall the release."
        }
      ]
    },
    {
      "id": "how-i-researched",
      "title": "How I researched",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I sat with agents through live calls, on the floor or over Zoom, to see how they used their systems and what would make their day easier. I listened in on calls where people described their problems, and sometimes their own idea of a fix. I met everyone in the chain: agents, operations managers, approvers, managers, and developers to close the technical gaps. The product and business requirement documents (PRDs and BRDs) gave me the business side."
        },
        {
          "kind": "paragraph",
          "text": "Then I built early prototypes to test my ideas before anything went to development."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Step — Tool — What it produced",
            "Questionnaires, surveys and usability tests — Typeform — Smooth forms for busy agents, and strong analytics",
            "Synthesis — FigJam — Personas from interviews, empathy maps, behaviour maps, user stories, competitor research",
            "Planning — FigJam — User flows, functional maps, a priority matrix, storyboards, wireframes"
          ]
        }
      ]
    },
    {
      "id": "from-one-chatbot-to-a-suite",
      "title": "From one chatbot to a suite",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Buddy-sitting showed me the real problem: finding the right information at the right time. That became the first TaskGPT, a chatbot set up for each client. It put the client's business information at the agent's fingertips, so agents no longer kept several portals open before a call. They could ask it anything about the client, the way they ask ChatGPT, and it answered from the client's own knowledge base through retrieval-augmented generation (RAG). AHT dropped quickly."
        },
        {
          "kind": "paragraph",
          "text": "Then it spread. Managers, sales teams and team leads started to use it, and soon every campaign wanted TaskGPT. It grew into campaigns in 14 countries, as part of a TaskUs suite used by around 35,000 people a day. When TaskGPT became the name of the whole suite, the chatbot took the name AssistAI."
        },
        {
          "kind": "paragraph",
          "text": "Later, TaskUs moved its operations away from Google products and built its own browser. The work that lived in sheets and documents moved into TaskGPT. That is where Document Search comes in."
        },
        {
          "kind": "paragraph",
          "text": "When TaskUs planned to sell the products commercially, the brand team caught up with us. We revamped the products a little and renamed some of them, which is how TaskScribe became AuthorAI. After that revamp, adoption rose by an average of 12% ."
        }
      ]
    },
    {
      "id": "how-the-suite-fits-together",
      "title": "How the suite fits together",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "TaskGPT is not 11 separate tools. It is one loop, and each product has a place in it."
        },
        {
          "kind": "paragraph",
          "text": "Every query feeds the next fix: set up, use, measure, improve"
        },
        {
          "kind": "paragraph",
          "text": "Set up"
        },
        {
          "kind": "paragraph",
          "text": "Admins and knowledge owners"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Chatbotify : bot, model, masking",
            "KB Utility : versioned articles",
            "Agentic AI : agents, tools, connectors"
          ]
        },
        {
          "kind": "paragraph",
          "text": "Use"
        },
        {
          "kind": "paragraph",
          "text": "Agents on calls, chats and tickets"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Home Page : every product and instance",
            "AssistAI : answers from the client KB",
            "AuthorAI, Document Search, 7 extensions"
          ]
        },
        {
          "kind": "paragraph",
          "text": "Measure"
        },
        {
          "kind": "paragraph",
          "text": "Managers, operations managers, AI ops"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "TaskGPT Dashboard : use, quality, cost",
            "Observability : every step of a query",
            "Reports : rows to view and export"
          ]
        },
        {
          "kind": "paragraph",
          "text": "Improve"
        },
        {
          "kind": "paragraph",
          "text": "Reviewers and knowledge owners"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Review : is the answer acceptable?",
            "Knowledge gaps listed as real queries",
            "Owners publish a new KB version"
          ]
        },
        {
          "kind": "paragraph",
          "text": "Protect, under every step"
        },
        {
          "kind": "paragraph",
          "text": "PII masking, guardrails in and out, sensitive-information check, BCP backup engine, roles"
        },
        {
          "kind": "paragraph",
          "text": "Measure is the centre of the loop. The dashboard and the logs show where answers fail, and the fix goes back into setup as a new knowledge base version. Safety sits under every step."
        }
      ]
    },
    {
      "id": "one-real-moment",
      "title": "One real moment: the quarter-end demo",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "TaskUs is built on trust. It calls itself a people-first company, and \"People First\" sits on every TaskGPT login screen. I worked in more than one call centre during college, and none came close to TaskUs on culture, pay or work-life balance. The same trust runs through its client relationships. When TaskUs says a change will lift a client's content moderation or customer handling, the client believes it. That trust rests on transparency, and with AI, transparency means showing the numbers."
        },
        {
          "kind": "paragraph",
          "text": "We moved fast from day one. Within a week of OpenAI's ChatGPT launch on 30 November 2022, we demoed our own AI chatbot to a client. It put accurate answers at the agent's fingertips, for internal operations and for customer support. TaskGPT sold quickly. Developers onboarded client after client with Chatbotify, which I designed so that a new instance took minutes, while each client could still have its own customisations."
        },
        {
          "kind": "paragraph",
          "text": "Near the end of a quarter, our SVP came to me with a question: how do we show clients, in simple numbers and visuals, how TaskGPT helps them? My manager wanted to go as deep as possible. The development manager wanted to show what happens in the code. I answered both with one design: simple on the surface, deep underneath."
        },
        {
          "kind": "paragraph",
          "text": "I designed for one moment: our SVP on a client call, showing how TaskUs helps the client's teams deliver their best work without stress. So the first screen shows only the primary numbers: active users against provisioned users for each campaign, with a trend line. No wall of graphs and charts."
        },
        {
          "kind": "paragraph",
          "text": "The depth sits one level down:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Every query. What each teammate asked, the response, whether they liked it, and whether it got an answer or failed.",
            "Where it failed. A query passes through 16 steps before the answer arrives: from sensitive-information detection, masking and small talk, through input guardrails, the embedding call, the vector database and file reading, to the LLM call and output guardrails. A compact table opens inside the row, so people see every step without changing screens or going back and forth.",
            "The full trail. The conversation between the system and the AI, with its reasoning. The citations behind each answer, which show the knowledge base it came from, or reveal that the model made one up. Metadata and LLM details in their own tabs."
          ]
        },
        {
          "kind": "paragraph",
          "text": "My whole focus was to make that call a success. The next quarter, TaskGPT sold even faster, and existing clients asked which other TaskGPT tools could help their customer support and their internal operations."
        }
      ]
    },
    {
      "id": "dashboards-and-reports",
      "title": "Dashboards and reports: measured from the start",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I designed TaskGPT to be measured from day one. Three products answer three different questions, at three levels of detail."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Product — The question it answers — Level of detail — Main users",
            "TaskGPT Dashboard — Is the AI used, is it right, and what does it cost? — Product and client instance, filtered by campaign, LOB, site, role and time — Managers, operations managers",
            "Observability — What happened on this one query, and why? — One interaction, step by step — Reviewers, AI operations",
            "Reports — Can I get the rows to share or audit? — Raw records to view and export — Managers, campaign owners and clients"
          ]
        },
        {
          "kind": "paragraph",
          "text": "What I instrumented. Eight groups of KPIs, each with a one-line definition in the product."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Group — KPIs — The question it answers",
            "Users — Active users out of provisioned users, average active users, adoption at 50% or more — Is the AI reaching the people it was set up for?",
            "Engagement — User engagement, average engagement, queries per user, interactions per user — Do people come back, and how deeply do they use it?",
            "Responses — Valid responses (valid intents out of all intents), knowledge gaps (partial understanding or small talk), failed responses (API or model failure) — Is it answering correctly?",
            "Guardrails — Total, incoming and outgoing guardrail hits — Is it staying safe?",
            "Sessions — Sessions and interactions, queries per session, average response time — How do people use it, and how fast does it answer?",
            "Consumption — Total tokens, tokens per user, tokens per session — Where is the oil going?",
            "Feedback — Feedback submitted, thumbs up and down, average product, quality and NLU ratings — How does it feel to use?",
            "Review — Interactions reviewed, knowledge gaps reviewed, thumbs-down answers reviewed, review reasons — What do we fix next?"
          ]
        },
        {
          "kind": "paragraph",
          "text": "The extensions carry the same idea. Each Chrome extension opens on the person's own numbers: queries this session, characters translated, or time on task. The people who use the AI see its effect, not only their managers."
        },
        {
          "kind": "paragraph",
          "text": "Five rules I used across all three"
        },
        {
          "kind": "list",
          "ordered": true,
          "items": [
            "Every number has its definition next to it. A number with no definition starts an argument. Each KPI card has an info icon with one line, such as \"Active users count out of total provisioned users on the system\".",
            "Ratios, not raw counts. Active users show against provisioned users, and valid responses against all responses. A share tells a manager what to do. A count alone does not.",
            "One filter grammar. Product, instance, campaign, LOB, site and date range work the same way in the dashboard, Observability and Reports. People learn it once.",
            "From a number to the rows behind it. Each KPI card opens its detail. Knowledge gaps, guardrail hits, valid queries and small talk show as lists of real queries with usage counts.",
            "Show where it broke. In Observability, each step of the AI pipeline has a letter, so a person can name the failed step in a ticket."
          ]
        },
        {
          "kind": "paragraph",
          "text": "How it grew. Reports start from one form: pick a product, an instance, a report type and a date range, then download it or view it. View Report opens the rows on screen, with the same filters as the dashboard. The report types grew to cover audit logs, adoption and feedback, and daily active users. The June 2024 Observability update gave each interaction a detailed view with a review step. In March 2025 the dashboard gained a review summary: how many interactions, knowledge gaps and thumbs-down answers were reviewed, and why."
        },
        {
          "kind": "paragraph",
          "text": "The numbers lead to a fix. A reviewer marks an answer as not acceptable and picks the reason: knowledge gap, guardrails or knowledge base. Knowledge gaps go to the knowledge owners. They fix the article in the KnowledgeBase Utility and publish a new version, and AssistAI shows that version in the chat. If a dashboard does not help someone act, it is just a beautiful representation of your data."
        }
      ]
    },
    {
      "id": "trust-and-safety-by-design",
      "title": "Trust and safety by design",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Agents will not use an AI on a live call if they cannot trust it with customer data. So I put safety into the screens, not only into the code."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "PII masking. Each chatbot has masking rules. Numbers such as ATM card, Aadhaar, PAN and driving licence numbers change to stars before the text goes to the model. Master rules apply to every chatbot.",
            "Sensitive-information check. If an agent types something that looks sensitive, the chat asks first: Don't share, Share masked, or Yes (not recommended). The safe choice comes first.",
            "Guardrails in and out. Incoming and outgoing guardrail hits show on the dashboard and on each logged query.",
            "A privacy line under every input. It tells people not to share passwords or financial data, and that the AI can make mistakes.",
            "Chat visibility. A chat is private, shared with the supervisor and immediate reporter (the default), or public. A change of chat type tells the supervisor.",
            "A backup engine. BCP moves every chatbot to a second AI provider in one action.",
            "Roles and privileges. Each role sees only what it needs (table below).",
            "An encrypted layer. Moving the suite behind an encrypted layer solved the privacy problem.",
            "Moderator wellbeing. Shield blurs images before a moderator sees them and reminds them to take breaks. Shield Co-Pilot explains each policy, so moderators do not have to search for it.",
            "A score on every guess. TranslateBuddy and Deepfake Detection show a confidence score, and TranslateBuddy warns when accuracy drops."
          ]
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Role — What they see and do",
            "Agents (teammates) — The tools their managers approved and the Digital IT team assigned to their campaign",
            "Team leads — Work with clients, and advise them on which tools will help their campaign",
            "Managers — Adapt TaskGPT to each client's extra requirements and changes",
            "Admins and super admins — Control privileges for every campaign and user; onboard new clients; help them set up, import their data and connect their systems; manage role switching"
          ]
        },
        {
          "kind": "paragraph",
          "text": "Managers and admins can switch roles. They use it to see the teammate view, check how a campaign performs, debug a problem, or prepare for a client call."
        }
      ]
    },
    {
      "id": "design-system-and-how-i-worked",
      "title": "Design system and how I worked",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "TaskGPT used the TaskUs design system, with its own component layer on top. The global components could not cover TaskGPT's multi-tenant admin. There, a team onboarded clients, imported employees, and set the tools, AI model and markdown knowledge base for each campaign. I agreed the layer with developers and managers, and planned to merge it back as a branch for reuse."
        },
        {
          "kind": "paragraph",
          "text": "What the Figma file shows about the process:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Components for every state. Date range presets, single and multi-select dropdowns, input states, table row states, tooltips, badges, and error, success and system modals.",
            "An admin for every product. All products were multi-tenant, so each one had its own admin, designed for control of user roles.",
            "Accessibility. I designed the suite and the extensions to WCAG 2.2 AA.",
            "Versions kept side by side. Document Search is on version 4 and TranslateBuddy on version 3. Agentic AI, TaskScribe, Shield and Productivity Tracker each have an old and a new design. Older versions sit on their own pages.",
            "A framework page per product. Most hold the older versions of the product. Some also hold the process, and the thoughts I noted while I built it.",
            "Research beside the work. The extension files keep screenshots of the earlier screens and of reference designs next to the new work.",
            "Specs with defaults. The TaskScribe file defines each writing feature, what it is for, and its default setting.",
            "Feedback on the live build. Live users sent regular usability feedback, and we planned it into sprints. The AuthorAI feedback section (September 2024) puts screenshots of the build beside the fixes. Notes on the TaskGPT extension, such as \"Reduce the height of the button by 20% \", track small fixes.",
            "Notes for developers. Click-by-click annotations in the KnowledgeBase Utility, and a dashboard \"updated as per development requirement\" in March 2025.",
            "The business's own words. When AI suggested interface labels, I kept only the ones that matched the words agents and clients already used."
          ]
        }
      ]
    },
    {
      "id": "outcome-and-what-i-learned",
      "title": "Outcome and what I learned",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "All 11 products and 7 extensions shipped and went live. TaskGPT ran across 14 countries as part of a TaskUs product suite used by around 35,000 people a day. The TaskGPT chatbot, later named AssistAI, gave the first, fast drop: once agents had each client's details at their fingertips, AHT fell, and efficiency and accuracy rose. AuthorAI and the extensions added to it, on calls and in content moderation. Together they cut call-handling time by 20% and operating costs by 20% , and we reviewed the results with clients on calls. Setting up a new client instance went from about a day of code to minutes in Chatbotify, and after the commercial revamp, adoption rose by an average of 12% . Because measurement was part of the design, the team could see adoption, answer quality and token cost side by side, and decide where to invest next."
        },
        {
          "kind": "list",
          "ordered": true,
          "items": [
            "Put help where the work is. A second app in the middle of a call is a pause the customer hears.",
            "Show what the AI did. The knowledge base version, the source, the BCP banner and the status flag let people see the system's state. Trust follows.",
            "Design for the next decision, not the data. Each dashboard view answers one person's next question.",
            "Close the loop. A knowledge gap is only useful when it reaches the person who can fix it.",
            "Let real use shape the next feature. The AuthorAI templates came straight from a survey of how people used TaskGPT.",
            "Propose, don't wait. I pitched the Home Page and the dashboard myself, and both went into development."
          ]
        }
      ]
    },
    {
      "id": "part-2",
      "title": "Part 2 Product by product",
      "blocks": []
    },
    {
      "id": "document-search",
      "title": "01 Document Search",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Ask one question across a client's whole document library, and get an answer for each file with its reasoning and citation."
        },
        {
          "kind": "paragraph",
          "text": "The story. It began as a proof of concept for the sales team, and went live after the proof of concept worked. A lead who manages several top logos came to Digital IT with a problem. From cold lead to warm lead to signed client, the same questions come up in meeting after meeting. Everyone involved in onboarding has to answer them again, from more than 50 long documents, with KPI data and citations. Each client call also needed the people who knew those details on the call."
        },
        {
          "kind": "paragraph",
          "text": "They did not bring a solution, only how they worked. I joined a call with my managers to see it. They used several sheets and the find function to hunt for a term across many documents, in as few tries as they could. I also saw that they kept the files in Google Drive, so I proposed a Google Drive connector."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-document-search-1.jpg",
          "alt": "Document Search page where a user selects a question, picks the clients to search and starts the search.",
          "width": 1600,
          "height": 1000,
          "caption": "Question with clients selected"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "One question field. People pick a saved question or write a new one, then choose the clients to search. Version 4 adds a list of processed clients and quick chips to add a new client.",
            "Results for each file. Client, path link, answer, reasoning and citation, plus a count such as \"45/45 file(s) found matching your query\". Results export.",
            "A queue state. \"Your question is in the queue, it will be processed soon\", with skeleton cards, because long searches run in the background.",
            "Requested Questions. Every question with who asked it, its status (success, in progress with \"4/5 files\", failed or terminated) and a Terminate action for long runs.",
            "Manage document search, for admins. Pick the client and the connector (Google Drive), paste and verify a path link, include sub-folders, and sync now. A Files tab shows the sync status of each file. A Questions tab holds the saved questions."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Start from intent. Under the hood the product can do a lot, but people come here to ask a question. So the page opens on one field: a saved question or a new one.",
            "The least clicks possible. Pick the clients, then search. The Google Drive connector syncs the files of many clients at once.",
            "No waiting. A search goes into a queue, and people carry on with other work while the agent finds the answers.",
            "Keep every answer. Answers, reasoning and citations are stored, and people view, share or download them in one click.",
            "Check before use. Answer, reasoning and citation sit together, so a person can check the AI before they use the answer."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Later phases planned more analytics and a bulk way to upload questions: upload an Excel file from a template, check its format, show results as they process, and download them."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-document-search-2.jpg",
          "alt": "Manage document search page where an admin connects a client's Google Drive folder, syncs it and checks the sync status of each file.",
          "width": 1600,
          "height": 1000,
          "caption": "Manage document search"
        }
      ]
    },
    {
      "id": "home-page",
      "title": "02 Home Page",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "One start page for every TaskGPT product, and for every client instance a person can open."
        },
        {
          "kind": "paragraph",
          "text": "The story. I pitched the Home Page to my manager. Every TaskGPT tool would open from one place, and the same page would serve admins: themes, BCP, roles, global and master settings, and user settings. I wanted it to feel like a front-end product, not an admin control panel. After his yes, I designed it with ideas from SaaS products used worldwide. The team liked how it showed every product they had built, and it went to development soon after. We later built the mobile version. An instance is a copy of a product set up for one client, for example AuthorAI for Adidas. The recent list is the admin view: it shows the instances created for clients, so admins can manage them and see how they perform."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-home-1.jpg",
          "alt": "TaskGPT home page with product cards, a table of recently used instances, and a settings panel with the BCP switch, management links, role and time zone.",
          "width": 1600,
          "height": 1000,
          "caption": "TaskGPT Home"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Product cards for every TaskGPT product, with Products, Analytics and Observability tabs.",
            "An Instances table. Name, last used, product, and a link that opens the instance. Filter chips for each product, a search, and a Recent view with its own empty state: \"You have no recently used product instances\".",
            "A settings panel. Activate BCP; manage users, roles, AssistAI and AuthorAI; global and master configuration; change or reset role; change time zone; log out.",
            "A mobile layout (built after the desktop version) ."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "The main list is instances, because admins manage and track each client's copy of a product.",
            "BCP sits on the home page, so an admin can act in one step during an outage.",
            "Role switch, managed by admins. Managers and admins use it to see the teammate view, check how a campaign performs, debug a problem, or prepare for a client call."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-home-2.jpg",
          "alt": "TaskGPT side navigation in two states: content and product menus with Observability open, and the settings menu with BCP, management, roles and time zone.",
          "width": 1276,
          "height": 1994,
          "caption": "Side navigation: products and settings"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-home-3.jpg",
          "alt": "TaskGPT settings menu with light mode, the BCP switch, role switching, the time zone and log out.",
          "width": 692,
          "height": 996,
          "caption": "Settings menu"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-home-extension-1.jpg",
          "alt": "Four states of the TaskGPT Chrome extension popup: the product list, Knowledge Assist session numbers, and the valid and total query history tables.",
          "width": 1600,
          "height": 531,
          "caption": "TaskGPT extension popup: products and session numbers"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-home-extension-2.jpg",
          "alt": "TaskGPT extension configuration panel where the user picks a product and an instance.",
          "width": 1344,
          "height": 1332,
          "caption": "TaskGPT extension: product and instance picker"
        }
      ]
    },
    {
      "id": "reports",
      "title": "03 Reports",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Records of what happened in TaskGPT, for people who need rows, not charts."
        },
        {
          "kind": "paragraph",
          "text": "The story. By then the suite had about 8 products, serving hundreds of clients and thousands of lines of business, run by more than 10,000 people across 14+ sites. Everyone asked how the product was doing, each for a different reason. Some had to justify the cost, and some the results. Some asked about adoption, others about engagement. I worked it out with our SVP, the director and the development manager. Reports answer all of them: audit logs, feedback on how agents perform, and daily and monthly active users (DAU and MAU)."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-reports-1.jpg",
          "alt": "Reports form where the user selects a product, a client, a report type and a date range, then downloads or views the report.",
          "width": 1600,
          "height": 1000,
          "caption": "Report form"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "The report form. Pick the product (for example Knowledge Assist), the instance, the report type and the date range. Then download, or view.",
            "The report view. View Report opens the rows on screen, with the same filters as the dashboard: campaign, LOB and site chips, a date range, rows per page and a download button. The header says which report and which instance you see.",
            "Report types: conversation history logs, audit logs, AssistAI adoption and feedback, and daily active users. The adoption report states its scope: teammate and SME data only.",
            "Product feedback report. Average product, quality and NLU ratings, each with its spread of star ratings, and the written feedback beside them, with sort and filters.",
            "Components for each state: date presets (today, yesterday, last week, last month, custom), single and multi-select dropdowns, table row states, tooltips, and success and error modals."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "View before download. The form offers both, so people check the rows on screen and download only what they need.",
            "One filter grammar across reports and dashboards, so a manager learns it once.",
            "Each report states whose data it holds."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-reports-2.jpg",
          "alt": "Report view after View Report, with search, a date range, filter chips, pagination and a table of conversation history logs.",
          "width": 1600,
          "height": 1000,
          "caption": "Report view (after View Report)"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-reports-3.jpg",
          "alt": "Product feedback report with overall, quality and NLU rating breakdowns beside a filtered list of user feedback entries.",
          "width": 1600,
          "height": 1000,
          "caption": "Product feedback"
        }
      ]
    },
    {
      "id": "authorai",
      "title": "04 AuthorAI ( TaskScribe )",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "A writing assistant for agents and teams: draft, rewrite and summarise in the right tone. Its earlier name was TaskScribe."
        },
        {
          "kind": "paragraph",
          "text": "The story. We wanted to go one step beyond chat. Writing a good prompt takes time, so we built one-click features on top of it. After TaskGPT launched, I ran a survey on how it helped agents and everyone else who used it. The patterns were clear:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Managers mostly summarised and drafted emails.",
            "Team leads checked sentiment in conversations, and pulled action items from emails and documents.",
            "Agents improved their writing and grammar, and polished their tone."
          ]
        },
        {
          "kind": "paragraph",
          "text": "From these patterns I planned one-click templates: summarise (in bullets or paragraphs), sentiment analysis, change tone, improve writing, and drafts of emails, articles and announcements. Admins control access and see usage, so the features keep growing. The product got so much praise that we launched it on its own. When TaskUs planned to sell it commercially, the brand team named it AuthorAI (it started as TaskScribe). After that revamp, adoption across the renamed products rose by an average of 12% ."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-authorai-1.jpg",
          "alt": "AuthorAI chat with writing-tool replies and shortcut chips such as Write an Email, Rephrase and Paraphrase above the input.",
          "width": 1600,
          "height": 1000,
          "caption": "Chat with shortcuts"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "A shortcut menu in the prompt bar. Write an email, a message, an article or a sentence; create an announcement; paraphrase; rephrase; templates; write a custom prompt.",
            "Actions on text. Summarise, find action items, improve writing, fix spelling and grammar, change tone (professional, friendly or casual), sentiment analysis, and a pronunciation helper for one word.",
            "Output layouts. Paragraph, bullet list or table.",
            "Favourite templates, so common tasks take one click.",
            "A privacy caution under the input. Do not share passwords or financial data, and the AI can make mistakes.",
            "Article Generation. Upload a DOC, TXT or PDF (up to 10 MB), or a URL, and get an article back. A list shows each document as processing, finished or failed, with download and retry. Errors say what to do, for example \"File size too big, maximum allowed 10mb\" with Re-Upload.",
            "A threaded view that puts AuthorAI content inside an AssistAI chat, plus light and dark themes."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Shortcuts start from the task, such as \"write an email\", not from a blank prompt, because writing a good prompt takes time.",
            "The templates come from real use. Each one matches a pattern from the survey.",
            "The September 2024 feedback round sits in the file, with screenshots of the live build beside the fixes."
          ]
        },
        {
          "kind": "paragraph",
          "text": "AuthorAI also ran as a Chrome extension. Its floating widget works on almost any website or tool the agent uses, as long as the extension is on. It also has its own panel in the Kustomer agent workspace. Section 12 covers both."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-authorai-2.jpg",
          "alt": "AuthorAI floating toolbar on a web page with the AuthorAI side panel open, including a service-unavailable message.",
          "width": 1600,
          "height": 930,
          "caption": "Floating widget on a web page, with side panel"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-authorai-3.jpg",
          "alt": "TaskGPT and AuthorAI panels inside the Kustomer agent workspace, next to a customer's refund question.",
          "width": 1600,
          "height": 739,
          "caption": "Inside Kustomer"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-authorai-4.jpg",
          "alt": "TaskScribe side panel summarising selected text on a web page, with the floating TaskScribe toolbar on the selection.",
          "width": 1600,
          "height": 830,
          "caption": "TaskScribe side panel on a selection"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-authorai-5.jpg",
          "alt": "The full TaskScribe revamp board: browser states, side panels, the edit and generate menus, history and prompt templates.",
          "width": 1600,
          "height": 714,
          "caption": "TaskScribe revamp, all states"
        }
      ]
    },
    {
      "id": "observability",
      "title": "05 Observability",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "See every AI interaction step by step, and judge if the answer was acceptable."
        },
        {
          "kind": "paragraph",
          "text": "The story. Our SVP proposed it, after the quarter-end question that shaped the design (see \"One real moment\" in Part 1). It became TaskUs's first actionable instrumentation of AI tools on client campaigns, built on two principles: data minimisation and privacy by design. The idea was to follow each query through every step: sensitive-information detection and masking, small talk, input guardrails, file reading, the vector database, the model call and output guardrails, until the answer reaches the user. For each step it records the time taken, and if a step fails, where and why. People can debug down to the raw data from the front end. My job was to make heavy, complex data easy to read, understand and fix."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-observability-1.jpg",
          "alt": "Observability campaign view with total active and provisioned users, a definition of each metric, and a campaign table with active-user trends.",
          "width": 1600,
          "height": 1000,
          "caption": "Campaign view"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Campaign view. Total active users and total provisioned users this month, each with its change and a definition you can open (\"What is Active Users?\"). A table of campaigns shows active users, provisioned users and an active-user trend line. Export to CSV.",
            "Interaction logs. One row per query: user, time, query, feedback (thumbs up or down), the response, and a status flag.",
            "The status flag. A bar of lettered steps for the AI pipeline: chatbot triggered, incoming guardrails, embedding call, vector database call, sent to the model, outgoing guardrails, PII masking and request status. The letter shows where a request stopped. Hover over it to see the overall time, the step that failed, and how the time splits between the middleware and the AI. Open the row to see each step with its timestamp, time taken and a remark such as \"Request failed\".",
            "Interaction detail. Tabs for response, prompt, metadata, LLM, feedback and citation. Metadata shows the masking flag, response time, database and model times, and tokens. LLM shows the engine, model, embedding model and BCP mode. Citation shows the file, document ID, version, chunk and score.",
            "Review. \"Is the response acceptable?\" Yes or No. A No asks for the reason: knowledge gap, guardrails or knowledge base. The view shows who reviewed it last, and Previous and Next move through the queue. Log review also shows the original text beside a translation.",
            "Smaller layouts at 1280 px wide for review on laptops."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Each step has a letter, so a person can name the failed step in a ticket. Colour alone cannot do that.",
            "Complex data in tabs: response, prompt, metadata, LLM, feedback and citation. Each person opens only what they need.",
            "The three review reasons match the review chart on the dashboard, so every review counts in the numbers.",
            "After a fix in the back end, the reviewer runs the query again from the prompt tab to check it."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-observability-2.jpg",
          "alt": "Interaction logs with the user, query, feedback and a status flag for each interaction, with one row expanded to show a failed LLM request step.",
          "width": 1600,
          "height": 1000,
          "caption": "Interaction logs with status flag"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-observability-3.jpg",
          "alt": "Interaction detail page with the query, response tabs and metadata cards for masking, response time, Pinecone and OpenAI timings and token counts.",
          "width": 1600,
          "height": 1000,
          "caption": "Interaction detail, metadata"
        }
      ]
    },
    {
      "id": "assistai",
      "title": "06 AssistAI",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The knowledge assistant agents use on live calls. It answers from the client's own knowledge base."
        },
        {
          "kind": "paragraph",
          "text": "The story. AssistAI is the first TaskGPT chatbot, the one at the start of this case study. When TaskGPT became the name of the whole suite, the chatbot became AssistAI. It is the fully equipped chatbot agents use on calls: each client's details at their fingertips, answered through RAG from that client's own knowledge base."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-assistai-1.jpg",
          "alt": "AssistAI full-screen chat for MoneyLion with the knowledge-base version, source tags, related questions and a Playground switch.",
          "width": 1600,
          "height": 1000,
          "caption": "Full-screen chat"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "A chat that shows its source of truth. The header shows the client and the knowledge base version, for example \"Ver. 15\". When the knowledge base changes during a chat, a divider says so: \"KB updated to Ver. 15.0.0\".",
            "Answer tools. A source tag (for example \"Source: Web\"), related questions, stats on demand (tokens and metadata), clear context, copy, regenerate, and thumbs up or down.",
            "A playground switch, to test a bot before release.",
            "Chat history with three visibility levels: private, default (you, your supervisor and your immediate reporter) and public. A change of chat type asks for confirmation, and says that the supervisor gets a notification.",
            "Feedback in two layers. On each response (positive or negative, with a reason). On the product (an emoji rating, \"Did you get the answers for your questions?\", and which product they needed).",
            "A floating version. A compact panel with a chatbot picker, a drawer for chat history, and file upload (the Chrome extensions are in section 12 ) .",
            "A sensitive-information check before a message goes out. The chat warns that the message looks like sensitive information, and offers three choices: Don't share, Share masked, or Yes (not recommended).",
            "A welcome screen that sets expectations. It remembers the conversation, takes corrections and declines inappropriate requests. Error states for when the service is down. Light, dark and mobile layouts."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Show the version. Agents and reviewers can tie an answer to the knowledge it came from.",
            "In the sensitive-information check, the safe choice comes first, and the risky choice says \"Not recommended\".",
            "Help goes where the agent already is. A mid-call tab switch is a pause the customer hears."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-assistai-2.jpg",
          "alt": "AssistAI floating panel with its chat-history drawer open, showing file upload, search and saved chats.",
          "width": 1440,
          "height": 1600,
          "caption": "Floating panel with drawer"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-assistai-3.jpg",
          "alt": "Sensitive-information check that asks the user to confirm before sharing, with Don't Share, Share Masked and Yes (Not Recommended) options.",
          "width": 1600,
          "height": 325,
          "caption": "Sensitive-information check"
        }
      ]
    },
    {
      "id": "agentic-ai",
      "title": "07 Agentic AI",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Build AI agents that do work with tools, not only answer questions. I designed it in early 2025, and it went live."
        },
        {
          "kind": "paragraph",
          "text": "The story. Our SVP proposed a system where anyone can create their own agent. We were among the first to try, and we were all learning. I simplified it by giving people every brick an agent needs to run. They start from ready-made instances built on real use cases, so they can build fast and simply, with no loss of capability. The builder holds every setting an agent needs, step by step, so nobody is overwhelmed."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-agentic-ai-1.jpg",
          "alt": "Agentic AI agent builder with the name, system instructions, model and tools on the left, and a live preview of the agent's reasoning and tool use on the right.",
          "width": 1600,
          "height": 944,
          "caption": "Agent builder with live preview"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "A framework first. Six layers: models, tools, knowledge and memory, audio and speech, guardrails, and orchestration. Each layer became a part of the builder.",
            "Version 1, inside the chatbot setup. LLMs, tools and environment; add or edit internal and external tools and their parameters; a feedback switch; and how many days to keep logs.",
            "The new AgenticAI app. Dashboard, Agents and Connectors, plus functions, web search, file search, computer use, a form builder and email templates.",
            "The agent builder. Name; system instructions (role and agent instruction); model (Amazon Bedrock, OpenAI or PaLM 2); tools (file search, code interpretation, functions); connectors (ServiceNow, Zendesk, Power BI, Kustomer, Jira, Workday, Slack); and the response format.",
            "A live preview beside the form. It shows the agent's chain of thought: what it searches (knowledge base, TaskGPT database, web) and which tools it reads (for example Power BI, Workday and ServiceNow). Logs are one click away.",
            "A flow canvas for guided conversations: a start node, messages with options, branches, and Create Ticket nodes with a tag, a model and a prompt. Save as a draft, then Launch."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Start from a ready-made instance, not a blank page.",
            "One step at a time. Every setting an agent needs is there, without overwhelming the person.",
            "Show the thinking. When an agent acts on business systems, people need to see what it read before they trust what it did.",
            "Form and preview side by side, so every change shows its effect at once."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-agentic-ai-2.jpg",
          "alt": "Agentic AI flow canvas that routes a customer from a first message through feedback, bug report and billing branches to ticket creation.",
          "width": 1600,
          "height": 1059,
          "caption": "Flow canvas"
        }
      ]
    },
    {
      "id": "chatbotify",
      "title": "08 Chatbotify",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Create and manage a chatbot (a Knowledge Assist) for each client, with no code."
        },
        {
          "kind": "paragraph",
          "text": "Chatbotify was the configuration layer before Agentic AI. Clients used it to manage their chatbots, and admins used it to create chatbots for clients. Agentic AI grew out of it. The first instance was built entirely in code, which took about a day. I designed Chatbotify so that a new client instance took minutes, with room for each client's own customisations."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-chatbotify-1.jpg",
          "alt": "Chatbotify knowledge-base step with the KB version, upload stats such as cost, tokens and chunks, and a table of knowledge-base versions and their status.",
          "width": 1600,
          "height": 1000,
          "caption": "Knowledge base step"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "A stepped setup: General, Knowledge Base and App Integrations, with Basic and Advanced tabs.",
            "Knowledge base setup. Choose a version or add a new one. Single or bulk upload. Create a new repository or update one. Four sources: local files, Google Drive, Glowstick API or an external API. Then the embedding model, the extraction method and the chunk method.",
            "\"Info about this KB\". Upload time, total cost, tokens used, total chunks and the vector index, so the cost of knowledge shows at setup.",
            "An upload tracker in five steps: file processing, text extraction, embeddings, vector database and knowledge repository.",
            "Structure checks. Each file shows if it has markdown headings. A warning asks for at least 3 headers or 200 lines. A PDF gets a warning to use DOC or TXT, because the system cannot read headings in a PDF. \"More info\" counts the headings at each level.",
            "Advanced settings. The provider and language model (GPT-3.5, GPT-4, PaLM 2, Llama 2, Jurassic-2, Titan and Claude 2) and the embedding model; small talk questions and answers; PII masking rules; playground instructions; welcome message; promote; app integrations.",
            "Master configuration for rules that apply to every chatbot: master small talk, master masking, and BCP for AI."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Tell people why a file will fail before it fails. Files without headings gave conflicting or missing answers, so the upload checks structure first.",
            "Two levels of rules. TaskUs admins create master rules, such as masking and small talk, once. Each client then switches them on or off for its own chatbot."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-chatbotify-2.jpg",
          "alt": "Chatbotify upload tracker and file-structure checks, with progress steps, markdown and file-type warnings, and a heading count.",
          "width": 1600,
          "height": 812,
          "caption": "Upload tracker and structure checks"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-chatbotify-3.jpg",
          "alt": "Chatbotify advanced settings for PII masking, where admins turn masking on for each phrase type and set the replacement text.",
          "width": 1600,
          "height": 1000,
          "caption": "PII masking rules"
        }
      ]
    },
    {
      "id": "bcp",
      "title": "09 BCP (Business Continuity Plan )",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "One action moves every chatbot from the primary AI engine to a backup engine when the primary fails."
        },
        {
          "kind": "paragraph",
          "text": "The story. BCP was built for days like the one when OpenAI had an outage. A lot of business was affected, and teams everywhere had to switch their AI models by hand. A client also asked us for a fallback. So we planned fallback settings for all our client instances: they choose the AI provider, the LLM model and its version for the primary and secondary engines. With BCP on, the secondary model answers instead. I planned it with my managers and designed it."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-bcp-1.jpg",
          "alt": "BCP page that shows OpenAI as the running primary engine, Anthropic as the secondary, and an Activate button.",
          "width": 1600,
          "height": 1000,
          "caption": "Primary running"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "A BCP screen in master configuration. Admins choose the AI provider, the LLM model and its version for each engine: primary (for example OpenAI) and secondary (for example Anthropic). One button activates it.",
            "A confirmation step before the switch, with Confirm and Not now.",
            "A clear active state. A red banner says BCP is active and the secondary AI engine now runs, \"excluding Exceptions\". \"Exceptions\" opens the client's own exceptions document in a new browser tab, for provisioned users. Deactivate reverses it, with its own confirmation.",
            "A banner on every screen. While BCP is on, every screen of every product shows it. Agent chats also show a BCP badge and \"Powered by Anthropic\", so agents know why answers may change.",
            "BCP in other places: a toggle in the home settings panel, and a BCP mode field in the LLM details of each logged interaction."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "One action, with a confirmation. An outage is stressful, so the switch is simple but hard to press by mistake.",
            "Say it everywhere it matters: in admin, in the agent chat and in the logs.",
            "Exceptions are written per client. Each client has its own exceptions document: the cases the backup engine does not cover, and how agents should handle them. It sits one click away from the banner."
          ]
        },
        {
          "kind": "paragraph",
          "text": "The backup engine was also a selling point. In the TaskGPT extension, the subscription upgrade lists a \"Back-Up AI Engine for Emergency (No Down Time)\" next to more knowledge bases and control of user access."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-bcp-2.jpg",
          "alt": "Agent chat with a banner that tells the user the Business Continuity Plan is active and the secondary AI engine is running.",
          "width": 1600,
          "height": 1000,
          "caption": "Agent chat with BCP banner"
        }
      ]
    },
    {
      "id": "knowledgebase-utility",
      "title": "10 KnowledgeBase Utility",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "A content tool where client content managers and operations managers write, version and publish the answers the chatbots use."
        },
        {
          "kind": "paragraph",
          "text": "The story. I worked it out with our SVP, the senior director and the developer lead, to help clients build better knowledge bases for their AI tools. Knowledge sits in several layers and keeps changing. So I proposed a branch model, like GitHub, to manage versions and to add or remove context. The articles come from clients, and their content managers and operations managers keep them up to date. Our tools help them format the articles and create the markdown the chatbots need."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-knowledgebase-1.jpg",
          "alt": "KnowledgeBase Utility versions list with published, archived and draft tabs, date filters and the latest version tagged.",
          "width": 1600,
          "height": 1000,
          "caption": "Versions list"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Repositories. Name, active version, created by, last updated and status, with filters by date and status.",
            "Versions in three states: published, draft and archived. A \"Latest\" badge marks the version the chatbot uses.",
            "Articles inside each version. A question title, an intent category, tags, a rich-text response, and an optional internal response: \"a followup question or suggestion for the teammate\".",
            "Two ways to edit: side by side with the article list, or full screen.",
            "Actions: publish, move to draft, archive (with a warning that archiving removes the version from the Knowledge Assist), export to file and copy link.",
            "Annotations for developers: what each link opens, and where warnings appear."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Articles are questions and answers, because the chatbot answers questions.",
            "The internal response is for the agent only. The customer gets the answer, and the agent gets a next step.",
            "Versions work like branches in GitHub, not edits in place. Every change stays traceable, and a reviewer can tie an answer to a version."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-knowledgebase-2.jpg",
          "alt": "KnowledgeBase Utility article editor, with the article list beside a form for the question, category, tags, response and internal response.",
          "width": 1600,
          "height": 1056,
          "caption": "Editing an article, side by side"
        }
      ]
    },
    {
      "id": "taskgpt-dashboard",
      "title": "11 TaskGPT Dashboard",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "One page that tells a manager if the AI is used, if it is right, and what it costs."
        },
        {
          "kind": "paragraph",
          "text": "The story. Like the Home Page, I proposed it, and everyone liked it. This is the screen where client trust formed, and the screen that sold TaskGPT most. It grew with the suite, as each new product added its numbers. The overview tracks users, sessions, responses and consumption. The feedback view tracks feature adoption, and averages each query's ratings for overall satisfaction, quality and coherence, and natural language understanding (NLU), with thumbs-up and thumbs-down details."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-dashboard-1.jpg",
          "alt": "TaskGPT dashboard overview for AssistAI, with campaign, line of business and site filters, KPI cards for users, engagement, responses, guardrails and sessions, and tables of knowledge-gap, guardrail, valid and small-talk queries.",
          "width": 1600,
          "height": 1494,
          "caption": "Dashboard overview"
        },
        {
          "kind": "paragraph",
          "text": "What I designed"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Scope first. Product and instance at the top. Then filter chips for campaign, LOB and site, a designation filter (teammate, team lead, manager, operations manager) and a timeframe (today, yesterday, last 7 days, month to date, year to date or custom).",
            "Six KPI groups in columns: users, engagement, responses, guardrails, sessions and consumption. Each card shows a ratio and a percentage, a trend line, and an arrow to the detail.",
            "A definition for each KPI behind an info icon that shows on hover. For example: \"Average tokens consumed per user in selected timeframe\".",
            "Tables under the KPIs: knowledge-gap queries, guardrail queries (input or output), valid queries and small-talk queries, each with a usage count.",
            "A Feedbacks tab, and a review dashboard (March 2025). Feedback submitted, knowledge gaps, and thumbs up and down. Interactions, knowledge gaps and thumbs-down answers reviewed. A review disposition chart by reason (knowledge gap, guardrails, knowledge base and more).",
            "Download and email the dashboard; empty and loading states; layouts at 1024 px and 1440 px wide."
          ]
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Ratios over raw counts. A share of provisioned users tells a manager what to do.",
            "Consumption sits beside quality. Token cost per user and per session shows where the oil is going.",
            "Knowledge gaps show as a list of real queries, not only a number, so a knowledge owner can fix them in the KnowledgeBase Utility."
          ]
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-dashboard-2.jpg",
          "alt": "Review dashboard with feedback and review summaries, a thumbs-up and thumbs-down split, a donut chart of review dispositions and a table of queries by usage count.",
          "width": 1600,
          "height": 1138,
          "caption": "Review dashboard (March 2025)"
        }
      ]
    },
    {
      "id": "chrome-extensions",
      "title": "12 Chrome extensions",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The extensions take TaskGPT into the tools people already use. The AuthorAI floating widget works on almost any website, and I designed the integrations for Zendesk and Kustomer. The Figma file has seven extensions, some in several versions, from 2022 to 2025. All of them went live."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Extension — Who it is for — What it does — Where it runs — First date in the file",
            "TaskGPT — Agents — Opens any TaskGPT product for the chosen client instance — Browser — July 2023",
            "TranslateBuddy — Agents on tickets in other languages — Translates the customer's message and the agent's reply, with a confidence score — Browser, then Zendesk chat and email — 2022",
            "TaskScribe, later AuthorAI — Agents and teams — Writes and edits from selected text — A floating widget on almost any website, and Kustomer — March 2024",
            "Shield — Content moderators — Wellbeing tools: image blur, break reminders, guided exercises, calming sound — Browser — August 2023",
            "Shield Co-Pilot — Content moderators — Finds policy violations in text and images, and explains why — The moderation tool — September 2025",
            "Deepfake Detection — Agents handling claims, and operations teams — Checks if an image is authentic or manipulated — Browser side panel — September 2024",
            "Productivity Tracker — Agents and team leads — Tracks sessions, breaks and time on each task — Browser — April 2025"
          ]
        },
        {
          "kind": "paragraph",
          "text": "What the extensions share"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "A small popup that opens on the person's own numbers. The TaskGPT popup lists every TaskGPT product, then shows valid and total queries for this session and the past 7 days, with a breakdown by date. TranslateBuddy shows characters translated this session and overall. Productivity Tracker shows the current session time.",
            "A side panel for the work, next to the page the person already has open.",
            "One login and one footer: version, security link and who is logged in.",
            "The same TaskGPT engine and rules. The TaskScribe panel shows \"Powered by Anthropic\" and a BCP badge when the backup engine runs. The TaskGPT popup also announces new features and fixes, and offers a subscription upgrade."
          ]
        },
        {
          "kind": "heading",
          "text": "TranslateBuddy",
          "id": "translatebuddy"
        },
        {
          "kind": "paragraph",
          "text": "Agents on international customer support answer customers in languages they do not speak. TranslateBuddy started as a standalone translator in the browser. It was more manual, but it already helped with multilingual conversations: an on-select mode, a clipboard of recent translations, a confidence score, a rating, and a note that accuracy drops when neither language is English. Then I designed it into Zendesk. There it detects the customer's language, translates the message, and prepares the answer, so the agent only reviews, edits and pastes it into the chat. Agents worked faster. The email version adds translated subject lines, translation of a selected part only, \"Show original\", and a transcript and summary of the whole thread in both languages, side by side."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-translatebuddy-1.jpg",
          "alt": "TranslateBuddy browser extension with source and target language pickers, two text areas and a Translate button.",
          "width": 1221,
          "height": 1600,
          "caption": "Browser translator"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-translatebuddy-2.jpg",
          "alt": "TranslateBuddy inside a Zendesk ticket, showing the customer and agent emails side by side in English and French.",
          "width": 1600,
          "height": 803,
          "caption": "Zendesk email transcript"
        },
        {
          "kind": "heading",
          "text": "TaskScribe and AuthorAI",
          "id": "taskscribe-and-authorai"
        },
        {
          "kind": "paragraph",
          "text": "A floating widget that works on almost any website or tool the agent uses, as long as the extension is on. The agent selects text, and a small toolbar appears beside it. From there they can summarise, explain, find action items, improve, fix grammar, make the text shorter or longer, simplify it, change its tone, or run it as a prompt. The toolbar opens a side panel with chat, templates (predefined and favourites), history and saved prompts. The file holds a feature spec with defaults: keep American or British English as found, write paragraphs, and keep subject lines and sentiment analysis off until asked. The May 2024 revamp became AuthorAI. The point of the revamps was to bring AuthorAI into the client's own systems, such as its own panel in the Kustomer agent workspace, so agents get its power where they already work. There, for a refund question, Find Action Items lists the refund link, email address and phone number to share."
        },
        {
          "kind": "heading",
          "text": "Shield",
          "id": "shield"
        },
        {
          "kind": "paragraph",
          "text": "Content moderators see harmful images and videos all day. Shield is a wellbeing extension, \"brought to you by your Wellness & Resiliency Department\". It started as a developer build that the marketing team demoed to a client who asked for it. The client liked what it could do, but the interface looked old and below standard. So it came to me. The developer build packed every tool into rows of tab buttons on one cramped screen. I turned it into a home of six cards, each with an icon and an on or off state, and gave each tool its own screen with a short explanation."
        },
        {
          "kind": "paragraph",
          "text": "The tools: image blur before the moderator sees anything (intensity, partial blur, greyscale, reveal on hover), so they can prepare and take a breath; reminders to stretch, drink water and breathe; Clear and Restore, a guided exercise that replaces a disturbing image in the mind with a calm one; Sensation Cleanse, an eye-movement exercise to calm the body; and Spatial Games and a Sound Studio for breaks."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-shield-1.jpg",
          "alt": "Six screens of the first Shield build by the developers, with dense rows of buttons and tooltip text below each screen.",
          "width": 1558,
          "height": 1714,
          "caption": "Before: the developer build"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-shield-2.jpg",
          "alt": "Redesigned Shield home with six cards: Blur, Wellness Breaks, Clean and Restore, Sound Studio, Spatial Games and Sensation Cleanse.",
          "width": 1013,
          "height": 1600,
          "caption": "After: home"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-shield-3.jpg",
          "alt": "Redesigned Shield blur settings with an intensity slider, Partial Blur and Grayscale toggles, and a short explanation of the tool.",
          "width": 896,
          "height": 1200,
          "caption": "After: blur settings"
        },
        {
          "kind": "heading",
          "text": "Shield Co-Pilot",
          "id": "shield-co-pilot"
        },
        {
          "kind": "paragraph",
          "text": "An AI co-pilot inside the moderation tool. It scans text or images, on its own or on request, and highlights the words that break a policy. A side panel lists the detected policies and sub-policies by severity (critical, high, medium, low). It defines each one, explains why the content is a violation, and links to the client's policy article. It detects and translates other languages. The moderator confirms the result (\"Were the chosen policies correct?\"), which helps the AI improve. An Alerts tab lists policy updates, and a word library keeps the terms. Moderators no longer switch screens to look up a policy, which saves time on every review."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-shield-copilot-1.jpg",
          "alt": "Shield Co-Pilot review panel listing the detected policies and sub-policies next to highlighted text, which is blurred in this image.",
          "width": 1600,
          "height": 1001,
          "caption": "Review with policy panel"
        },
        {
          "kind": "heading",
          "text": "Deepfake Detection",
          "id": "deepfake-detection"
        },
        {
          "kind": "paragraph",
          "text": "Agents often get fake claim calls, where the caller pretends to be a real user. In those claim processes, agents use this side panel to check the images. Operations teams use it too, when fake blogs and articles spread with false images. The ensemble result (authentic or not, with a score) sits on top. A breakdown follows: GAN, visual noise analysis, diffusion and face swaps, each with its own status. It shows the time taken and asks for a rating."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-deepfake-detection-1.jpg",
          "alt": "Deepfake Detection side panel with an overall authenticity result and a breakdown by GAN, visual noise, diffusion and face-swap checks, with the sample photo replaced by a placeholder.",
          "width": 800,
          "height": 1680,
          "caption": "Result and breakdown"
        },
        {
          "kind": "heading",
          "text": "Productivity Tracker",
          "id": "productivity-tracker"
        },
        {
          "kind": "paragraph",
          "text": "It came from a client, Zoom. Developers had a basic version (section 1 of its Figma page). I revamped it, and Zoom became the first campaign onboarded right after. Agents choose their campaign and LOB, start a session, take breaks, and start and end each task with its ticket details. To abort a task, they give a reason, and the log stays. The file also has a client-branded version."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-productivity-tracker-1.jpg",
          "alt": "Five screens of the basic Productivity Tracker build: login, start activity, select line of business, and a long ticket form.",
          "width": 1360,
          "height": 1087,
          "caption": "Before: the basic version"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/taskgpt-productivity-tracker-2.jpg",
          "alt": "Redesigned Productivity Tracker with the campaign and line of business, a task timer with break and end-session buttons, and a shorter ticket form.",
          "width": 525,
          "height": 1600,
          "caption": "After: session and task"
        },
        {
          "kind": "paragraph",
          "text": "Design decisions"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "Go to the work. Each extension sits beside the page the person already uses, so nobody changes tabs in the middle of a ticket.",
            "Protect the people who see the worst content. Shield lets moderators choose when to look. Co-Pilot explains the policy, so they do not have to search for it.",
            "Show confidence. Translation and deepfake results carry a score, so people know how far to trust them.",
            "Ask the person to confirm. Co-Pilot, TranslateBuddy and Deepfake Detection all ask for a rating or a check, and that feedback improves the AI."
          ]
        }
      ]
    }
  ]
};
