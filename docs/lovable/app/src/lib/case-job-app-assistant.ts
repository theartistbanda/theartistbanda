// Fixed case-study content sourced from https://dipeshgurav.com/case-job-app-assistant
import type { StudyContent } from "./maestro";

export const study: StudyContent = {
  "source": "https://dipeshgurav.com/case-job-app-assistant",
  "title": "Job App Assistant (Built with AI) , building the back room from scratch",
  "name": "Job App Assistant (Built with AI)",
  "subtitle": "Building the back room, from scratch",
  "context": "Selected projects",
  "intro": "A working AI web application: designed, coded, and deployed in a single session . Not a prototype. Not a Figma file. A live product with a real URL, a real server, and a real API key that never once appeared in the wrong place.",
  "facts": [
    {
      "label": "Type",
      "detail": "Case Study"
    },
    {
      "label": "Year",
      "detail": "2026"
    },
    {
      "label": "Role",
      "detail": "Designer · Developer · Product"
    },
    {
      "label": "Context",
      "detail": "Solo build · One session · Live product"
    },
    {
      "label": "Session",
      "detail": "1 day"
    },
    {
      "label": "Files",
      "detail": "4"
    },
    {
      "label": "Stack",
      "detail": "Node · Claude API"
    },
    {
      "label": "Status",
      "detail": "Live ↗"
    }
  ],
  "cover": {
    "src": "https://dipeshgurav.com/assets/jaa-cover.webp",
    "alt": "Job App Assistant: live app showing fit score, cover letter, Q&A, and contact research",
    "width": 2401,
    "height": 1254,
    "caption": "Job App Assistant: live app showing fit score, cover letter, Q&A, and contact research"
  },
  "resources": [
    {
      "href": "https://job-app-assistant.onrender.com/",
      "label": "Live"
    },
    {
      "href": "https://github.com/theartistbanda/job-app-assistant",
      "label": "GitHub"
    }
  ],
  "sections": [
    {
      "id": "i-didn-t-know-what-happened-after-the-click",
      "title": "I didn't know what happened after the click",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "I've been designing AI-powered products for three years. TaskGPT. Generative workflows. Claude as a design collaborator. But if you'd asked me what actually happens when a user clicks Generate on an AI tool, not conceptually, but at every literal step, I couldn't have told you."
        },
        {
          "kind": "paragraph",
          "text": "I knew there was a server. I knew there was an API key. I knew there was something called a backend. But where the key lived, why it couldn't live in the browser, what was actually running on the other end; I had no picture of it."
        },
        {
          "kind": "paragraph",
          "text": "For a designer who works at the intersection of human judgement and AI tools, that felt like a gap worth closing. Not by reading. By building."
        },
        {
          "kind": "paragraph",
          "text": "\"The concepts are learnable. The plumbing just needs to become visible once.\""
        }
      ]
    },
    {
      "id": "it-s-a-print-shop-once-you-see-it-you-can-t-unsee-it",
      "title": "It's a print shop, once you see it, you can't unsee it",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Before writing a single line of code, I needed an analogy that made the architecture legible. Imagine a print shop. A customer walks in through the front door, places an order. The counter person takes it to the back room, uses the machine, brings the shirt back out. The customer never touches the machine. They never see the access code to the back room."
        },
        {
          "kind": "paragraph",
          "text": "In an AI web app: the front door is the browser: what the user sees and touches. The back room is the server: a programme running somewhere, always on. The machine is the AI API: doing the actual work. The access code is the API key: the secret that proves you're allowed in."
        },
        {
          "kind": "paragraph",
          "text": "The rule is absolute: the key never leaves the back room. Not in the code. Not on GitHub. Not in the browser's network inspector. It lives only in the server's environment, set once in the hosting dashboard. Once that landed, the rest was just execution."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jaa-github-security.webp",
          "alt": "The print shop analogy: front door (browser), back room (server), printing machine (Anthropic API)",
          "width": 1201,
          "height": 627,
          "caption": "The print shop analogy: front door (browser), back room (server), printing machine (Anthropic API)"
        }
      ]
    },
    {
      "id": "a-job-application-assistant-genuinely-useful-genuinely-shipped",
      "title": "A job application assistant, genuinely useful, genuinely shipped",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Paste a job description, upload your resume, select what you need (cover letter, fit score with honest flags, Q&A answers, contact outreach template) and get a full application package back in seconds. Four files. Three separate concerns."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jaa-file-separation.webp",
          "alt": "File separation: index.html (floor plan), style.css (interior design), app.js (electrical wiring)",
          "width": 1201,
          "height": 627,
          "caption": "File separation: index.html (floor plan), style.css (interior design), app.js (electrical wiring)"
        },
        {
          "kind": "heading",
          "text": "Floor plan",
          "id": "heading-2"
        },
        {
          "kind": "paragraph",
          "text": "Structure only. No opinions on look or behaviour: rooms and walls, nothing decorative."
        },
        {
          "kind": "heading",
          "text": "Interior design",
          "id": "heading-4"
        },
        {
          "kind": "paragraph",
          "text": "Every visual decision. The dark surface system, the score circle that turns green, amber, or red. Change the look without touching the logic."
        },
        {
          "kind": "heading",
          "text": "Electrical wiring",
          "id": "heading-6"
        },
        {
          "kind": "paragraph",
          "text": "All behaviour. Click events, progress bar animation, localStorage history, bento grid rendering. Fix a bug without touching the design."
        },
        {
          "kind": "heading",
          "text": "The back room",
          "id": "heading-8"
        },
        {
          "kind": "paragraph",
          "text": "Runs on the server. Holds the key, calls Anthropic, returns structured JSON. The browser never speaks to Anthropic directly."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jaa-print-shop.webp",
          "alt": "What goes to GitHub vs what never leaves your Mac: the .env file stays off git forever",
          "width": 1201,
          "height": 627,
          "caption": "What goes to GitHub vs what never leaves your Mac: the .env file stays off git forever"
        }
      ]
    },
    {
      "id": "design-decides-first-code-follows",
      "title": "Design decides first, code follows",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The code executes intent. The intent is always a design decision first."
        },
        {
          "kind": "heading",
          "text": "Sticky generate button",
          "id": "heading-1"
        },
        {
          "kind": "paragraph",
          "text": "The input form is long: job description, checkboxes, resume upload, extra context. If the primary CTA scrolled away, users would have to hunt for it at exactly the moment they're ready to act. Pinning it to the bottom of the panel is a UX principle, not a code problem. Once the decision was made, the CSS was one property."
        },
        {
          "kind": "heading",
          "text": "Three-panel layout",
          "id": "heading-3"
        },
        {
          "kind": "paragraph",
          "text": "History on the left. Results in the centre. Input on the right. This is the same shell as Claude, ChatGPT, and Gemini, interfaces people use every day. The mental model arrives pre-loaded. Learning curve: near zero."
        },
        {
          "kind": "heading",
          "text": "Bento grid results",
          "id": "heading-5"
        },
        {
          "kind": "paragraph",
          "text": "A wall of text is the wrong answer for dense AI output. Results render as distinct tiles: fit score with a score circle, cover letter and Q&A side by side on desktop and stacked on mobile, contact research spanning the full width. Each tile has its own copy button. Information design, not decoration."
        },
        {
          "kind": "heading",
          "text": "Mobile sheet behaviour",
          "id": "heading-7"
        },
        {
          "kind": "paragraph",
          "text": "On mobile, the input panel slides up as a bottom sheet. A floating close button sits above it (circular, bordered, fixed), visible at all times. The generate button stays pinned at the bottom of the viewport in every state. These decisions reduce the cognitive distance between intent and action."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jaa-app-ui.webp",
          "alt": "Three-panel desktop layout annotated: history, results, input with sticky generate button",
          "width": 1200,
          "height": 627,
          "caption": "Three-panel desktop layout annotated: history, results, input with sticky generate button"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jaa-mobile-views.webp",
          "alt": "Mobile views: default input panel, bento results, history sidebar",
          "width": 1200,
          "height": 627,
          "caption": "Mobile views: default input panel, bento results, history sidebar"
        }
      ]
    },
    {
      "id": "from-code-on-a-laptop-to-a-url-you-can-share",
      "title": "From code on a laptop to a URL you can share",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The deployment loop, once understood, is almost embarrassingly simple. Write code locally. The API key lives in a .env file that never gets committed; .gitignore makes that permanent. Push to GitHub. Render watches the repository and redeploys automatically. The API key is set once in Render's dashboard, read at runtime, never visible in the codebase."
        },
        {
          "kind": "paragraph",
          "text": "Every future update is three commands: git add . → git commit → git push . Render handles the rest in under two minutes. The code is public on GitHub ."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/jaa-pipeline.webp",
          "alt": "Deployment pipeline: Mac to GitHub to Render to Claude API to live URL",
          "width": 1201,
          "height": 627,
          "caption": "Deployment pipeline: Mac to GitHub to Render to Claude API to live URL"
        }
      ]
    },
    {
      "id": "a-working-product-and-a-mental-model-that-won-t-leave",
      "title": "A working product, and a mental model that won't leave",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The app is live at job-app-assistant.onrender.com . It generates cover letters, fit scores, Q&A answers, and contact outreach templates: all structured, all copyable, all downloadable as PDF."
        },
        {
          "kind": "paragraph",
          "text": "But the more durable outcome is the picture in my head. I now know what the back room looks like. I know where the key lives, why it matters, what each file owns and why that separation is worth defending. I know the difference between a concept that lives in a deck and a product that lives on a server."
        },
        {
          "kind": "paragraph",
          "text": "For a designer who works at the intersection of human judgement and AI tools, that picture changes what's possible."
        },
        {
          "kind": "paragraph",
          "text": "\"The code executes the intent. The intent is always a design decision first.\""
        }
      ]
    }
  ]
};
