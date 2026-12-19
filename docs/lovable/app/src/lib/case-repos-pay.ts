// Fixed case-study content sourced from https://dipeshgurav.com/case-repos-pay
import type { StudyContent } from "./maestro";

export const study: StudyContent = {
  "source": "https://dipeshgurav.com/case-repos-pay",
  "title": "Repos Pay: diesel on credit, with trust on both sides",
  "name": "Repos Pay",
  "subtitle": "Diesel on credit, with trust on both sides",
  "context": "Selected projects",
  "intro": "Repos Energy delivers diesel to the doorstep of businesses through mobile petrol pumps. Many of these businesses buy fuel in large amounts, but their money comes in on long cycles . So they need credit. For the pump owner who sells the fuel, credit is a risk : bad debt, paperwork and legal steps.",
  "facts": [
    {
      "label": "Role",
      "detail": "The only designer, working with the developers. I took Repos on as a project, not a job. Research, flows, the revamp of the Repos delivery app, Repos Pay from scratch, UI for all five surfaces, the Repos Pay brand, Lottie checkout animations, style sheets and developer handover"
    },
    {
      "label": "Team",
      "detail": "Me and the Repos developers"
    },
    {
      "label": "Timeline",
      "detail": "2020 (the screens carry dates from October to December 2020)"
    },
    {
      "label": "Platforms",
      "detail": "Customer web dashboard, customer app (Android and iOS), partner web dashboard, partner app (Android and iOS), Repos admin web portal"
    },
    {
      "label": "Users",
      "detail": "Businesses that buy diesel in bulk (customers), petrol pump owners and dealers who sell and deliver it (partners), and the Repos operations team (admins)"
    },
    {
      "label": "Status",
      "detail": "The revamped Repos delivery app and Repos Pay both went live"
    }
  ],
  "cover": {
    "src": "https://dipeshgurav.com/assets/repos-pay-hero-1.jpg",
    "alt": "Customer web dashboard: \"Good Morning, Aishwary\" with Repos Pay marked Active, an Energy Score gauge at 850 that rose 10 last week and 30 last month, total credit utilised and outstanding, counts of ongoing, overdue and due orders, a banner to upload proof of an offline payment, and order cards with due-date bars.",
    "width": 1600,
    "height": 1120,
    "caption": "The customer dashboard with Repos Pay active: the Energy Score, credit used and outstanding, and every order that is due."
  },
  "resources": [],
  "sections": [
    {
      "id": "the-brief",
      "title": "The brief",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Repos Energy is a Pune company. It builds mobile petrol pumps and works with fuel station owners to deliver diesel to the doorstep. Its customers are businesses. The sample data in the files shows housing societies, industrial sites and hotels."
        },
        {
          "kind": "paragraph",
          "text": "These customers buy fuel often and in large amounts. But their money comes in on long cycles, so paying for every order up front is hard. Credit is the obvious answer. For the pump owner, it is also a risk. A customer who does not pay becomes bad debt. Every credit deal needs paperwork and a legal agreement."
        },
        {
          "kind": "paragraph",
          "text": "Repos Pay had to give the customer credit, and give the pump owner enough trust to say yes."
        },
        {
          "kind": "paragraph",
          "text": "The project had two parts. I revamped the main Repos delivery app, for customers and for partners. And I designed Repos Pay from scratch and built it into that app, so credit became part of the normal way to order fuel."
        }
      ]
    },
    {
      "id": "three-users-one-deal",
      "title": "Three users, one deal",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Every Repos Pay order has three parties. Each one needs something different."
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "The customer needs fuel today and time to pay. They want to know the full cost before they agree.",
            "The pump owner (partner) sells the fuel. They need to know who they lend to, what is due, and when.",
            "Repos (admin) stands in the middle. It needs to see every agreement, every payment and every problem in one place."
          ]
        },
        {
          "kind": "paragraph",
          "text": "So I designed one deal seen from three sides. The same order, the same agreement and the same due date appear on every surface. Only the actions change."
        }
      ]
    },
    {
      "id": "research",
      "title": "Research",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Before I designed a screen, I spoke with the people on each side of a credit deal:"
        },
        {
          "kind": "list",
          "ordered": false,
          "items": [
            "A few petrol pump owners. They would give the credit, so they carry the risk.",
            "Decision makers at companies that order fuel. They would ask for the credit and sign for it.",
            "Some creditors who work in the fuel industry. They already lend in this market, so they know how credit goes wrong."
          ]
        },
        {
          "kind": "paragraph",
          "text": "These talks became the three users of the product."
        },
        {
          "kind": "paragraph",
          "text": "The biggest finding was about the apps they already used. Most of them knew only WhatsApp and Dukaan (an Indian app that lets small sellers set up an online shop from a phone). Both need very little technical knowledge. So simple use mattered more than visual detail. I kept every screen free of clutter: one question at a time, plain words, and only the numbers needed for the next decision."
        },
        {
          "kind": "paragraph",
          "text": "Trust came from checks the customer never sees. Repos verifies each customer's CIBIL score and runs a background check through a third-party firm. That is why Repos can guarantee the transaction, and why a pump owner can say yes to a customer they do not know."
        }
      ]
    },
    {
      "id": "key-design-decisions",
      "title": "Key design decisions",
      "blocks": [
        {
          "kind": "heading",
          "text": "1. Credit is a choice inside the normal order",
          "id": "credit-is-a-choice"
        },
        {
          "kind": "paragraph",
          "text": "A customer does not go to a different product to buy on credit. The order form has a Repos Pay option. In the app, the customer sees one question: \"Do you want to use ReposPay service?\" If they say no, the normal order continues. The Figma file maps both paths side by side: a normal order, and an order from an active Repos Pay user."
        },
        {
          "kind": "paragraph",
          "text": "On the pump list, a \"PayLater Only\" switch shows only the pumps that accept Repos Pay. Each of those pumps carries the Repos Pay mark, next to stock, rating, rate, fuel density and time of arrival. The customer can sort by cheapest or fastest."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-order-app-1.jpg",
          "alt": "Customer app, Order Details: fuel type, date, asset, quantity with quick-pick chips, a Repos Pay checkbox with a Learn More link, and an Order Now button.",
          "width": 822,
          "height": 1462,
          "caption": "In the app, Repos Pay is one checkbox on the normal order form."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-pump-list-web-1.jpg",
          "alt": "Place Order, step 2 of 5, Select Mobile Pump: a table of pumps with stock, rating, rate, density and arrival time, Cheapest and Fastest buttons, and a \"Repos Pay only\" switch. Pumps that accept Repos Pay carry the Pay mark.",
          "width": 1600,
          "height": 1120,
          "caption": "On the web, one switch shows only the pumps that accept Repos Pay."
        },
        {
          "kind": "heading",
          "text": "2. Ask two questions: how much, and how long",
          "id": "how-much-and-how-long"
        },
        {
          "kind": "paragraph",
          "text": "The credit step asks for the credit amount. Next to it, the customer sees the order total and the amount they still pay now. Then they choose a period: 3, 7, 15 or 30 days. Each option shows the estimated amount payable. In the app, it is one plain question: \"In how many days will you pay back?\", with the estimated payable value above it."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-credit-details-1.jpg",
          "alt": "Credit Details: a field for the credit amount next to the order total and the amount due after credit, and four credit periods to choose from: 3, 7, 15 and 30 days.",
          "width": 1436,
          "height": 1680,
          "caption": "Two questions: how much credit, and for how many days."
        },
        {
          "kind": "heading",
          "text": "3. The full cost comes before the signature",
          "id": "full-cost-before-the-signature"
        },
        {
          "kind": "paragraph",
          "text": "The order summary shows each part of the price on its own line: fuel amount, credit days, credit amount, convenience charge, GST and total. A side panel shows the credit terms: credit days, credit amount, score, interest and incentive. The customer can view and download the agreement PDF before they sign. If the price for the delivery date is not set yet, the screen says so, and says that the bill will use the price on the day of delivery."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-summary-web-1.jpg",
          "alt": "Order Summary, step 3 of 5: a map with arrival time, the pump and the delivery address, a note that the bill uses the price on the delivery day, the agreement PDF with View and Download, and a side panel with the Repos Pay terms and the full price breakdown.",
          "width": 1600,
          "height": 1120,
          "caption": "Every part of the price, the credit terms and the agreement, before the signature."
        },
        {
          "kind": "heading",
          "text": "4. A signature that works on any device",
          "id": "a-signature-that-works-on-any-device"
        },
        {
          "kind": "paragraph",
          "text": "Customers and pump owners sign in three ways: draw, type, or upload a photo of their signature (JPEG or PNG, up to 1 MB). The \"Tutorial\" page in the customer app file shows the signature box rebuilt as one interactive component with three states, in place of three separate screens."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-signature-before-1.jpg",
          "alt": "Before: three separate Sign Agreement screens, one for each way to sign (draw, type and upload), each with the agreement to view or download and a Place Order button above \"Secured with Blockchain\".",
          "width": 1600,
          "height": 940,
          "caption": "Before: one screen for each way to sign"
        },
        {
          "kind": "heading",
          "text": "5. Both sides sign",
          "id": "both-sides-sign"
        },
        {
          "kind": "paragraph",
          "text": "The order does not start until the pump owner agrees. On the partner web and app, a credit request arrives as a card under \"Pending Decision\" with Accept and Reject. The order detail shows what the pump owner needs to decide: the part payment, the credit amount, the credit days and the due date. Then the pump owner signs the same agreement and accepts the order."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-partner-pending-1.jpg",
          "alt": "Partner app, a Repos Pay order waiting for a decision: order, price and delivery details, then part payment, credit amount, credit days and due date in blue, with Reject and Sign & Accept buttons.",
          "width": 822,
          "height": 1462,
          "caption": "The pump owner sees the part payment, credit amount, credit days and due date before deciding."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-partner-sign-1.jpg",
          "alt": "Partner app, Sign Agreement: a signature box with Draw, Type and Upload, the agreement to view or download, and an Accept Order button above \"Secured with Blockchain\".",
          "width": 822,
          "height": 1462,
          "caption": "The pump owner signs the same agreement to accept the order."
        },
        {
          "kind": "heading",
          "text": "6. A score the customer can improve",
          "id": "a-score-the-customer-can-improve"
        },
        {
          "kind": "paragraph",
          "text": "Credit terms depend on the Energy Score. The onboarding FAQ explains it in one line: an average of the customer's CIBIL score, social proof and payment history. The dashboard shows the score on a gauge, with a label (\"Good Score\") and how much it moved last week and last month. A good score means lower interest, and paying before the due date earns incentives. Small lines remind the customer at the right moment: \"Delayed payments will affect Energy Score.\" The score in the order summary comes with a \"Tips to Improve\" link."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-energy-score-1.jpg",
          "alt": "Customer app home with Repos Pay active: the Energy Score gauge at 850, its change last week and last month, a Learn More button, total credit utilised and outstanding, and counts of overdue, ongoing and due orders.",
          "width": 822,
          "height": 2160,
          "caption": "The Energy Score on the app home, with its change last week and last month."
        },
        {
          "kind": "heading",
          "text": "7. Onboarding that shows where you are",
          "id": "onboarding-that-shows-where-you-are"
        },
        {
          "kind": "paragraph",
          "text": "Before a customer can use credit, they upload KYC documents. The onboarding screen shows five steps in \"How it works\": find Repos Pay pumps, enter the credit amount, select the period, sign the agreement, done. Next to it, \"Get started\" shows each document with its status. A rejected document shows the reason and an upload button, so the customer knows what to fix."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-onboarding-1.jpg",
          "alt": "Repos Pay onboarding on the web: How it works in five steps, Get started with KYC documents (Aadhaar rejected with a reason and an Upload link, PAN card waiting for approval), and two questions about the Energy Score.",
          "width": 1600,
          "height": 1120,
          "caption": "Onboarding: how it works, and the status of each KYC document."
        },
        {
          "kind": "heading",
          "text": "8. Offline payments still count",
          "id": "offline-payments-still-count"
        },
        {
          "kind": "paragraph",
          "text": "Some customers pay by cheque or demand draft. Online payment opens Razorpay, and offline payment is a choice on the same screen. On the dashboard, one banner asks: \"Have you paid offline? Upload your source of truth.\" The customer or the pump owner uploads the proof. In the admin portal, each proof appears in a \"Payment Source of Truth\" table with who uploaded it, and Repos can accept or reject it."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-source-of-truth-1.jpg",
          "alt": "Repos admin, View Order Details: partner and customer cards, an agreement card secured by blockchain, order details with payment mode Repos Pay and payment status Pending, and a Payment Source of Truth table of proofs uploaded by the customer or partner, each with view, accept and reject actions.",
          "width": 1600,
          "height": 1424,
          "caption": "Proof of an offline payment, uploaded by either side and checked by Repos."
        },
        {
          "kind": "heading",
          "text": "9. What is owed, always in view",
          "id": "what-is-owed-always-in-view"
        },
        {
          "kind": "paragraph",
          "text": "The customer home shows three counts: ongoing, overdue and due orders, each in its own colour. Each order card has a bar that fills as the due date comes near, with \"Due in 3 days\" or \"Today\" in red. Cards that are due carry Call and Reminder actions. Notifications say it in plain words: \"You have 1 payment pending today.\""
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-orders-1.jpg",
          "alt": "Your Orders on the web: order cards with agreement status, part payment, due amount, credit days and due date, Call and Reminder actions, and an order detail panel open on the right.",
          "width": 1600,
          "height": 1120,
          "caption": "Order cards show what is due and when, with Call and Reminder actions."
        },
        {
          "kind": "heading",
          "text": "10. One place for Repos to hold the risk",
          "id": "one-place-to-hold-the-risk"
        },
        {
          "kind": "paragraph",
          "text": "The admin portal sorts every agreement into Pending, Accepted, Expired and Issue. An agreement with an issue says what went wrong, in one line: \"Customer was expected to make payment on 17-10-2020.\" The agreement page shows the credit details, the fee split ( 2% to the partner and 1% to Repos in the sample), the incentive and penalty rates with a \"How is it calculated?\" link, and the twelve sections of the agreement as rows that open on demand."
        },
        {
          "kind": "paragraph",
          "text": "For each pump owner, Repos can switch Repos Pay on or off, set the revenue share and the operating distance, and check KYC documents, credit given and payment received. For each customer, Repos sees a credit profile in one card: Energy Score, CIBIL score, Karza score, social proof rating, payment history score, the last three payment methods, type of entity, MSME class and sector. Repos can also set a custom weightage for the Finserv Pay Check (FPC) for one customer."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-admin-agreement-1.jpg",
          "alt": "Repos admin, View Agreements: partner Sameer Patil and customer Aishwary Dhare, credit details with an Issue tag and the line \"Customer was expected to make payment on 17-10-2020\", the convenience fee split (partner 2%, Repos 1%), incentive and penalty rates, and twelve agreement sections.",
          "width": 1598,
          "height": 1734,
          "caption": "Every agreement in one place, with the issue in one line."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-admin-customer-1.jpg",
          "alt": "Repos admin, customer details: contact and usage details, customer assets, KYC documents, Repos Pay switches with the FPC weightage, and a credit profile card with Energy Score, CIBIL score, Karza scan score, social proofing score, payment history and business details.",
          "width": 1600,
          "height": 1421,
          "caption": "A customer's credit profile in one card, next to the switches Repos controls."
        },
        {
          "kind": "heading",
          "text": "11. Trust shown, not only promised",
          "id": "trust-shown-not-only-promised"
        },
        {
          "kind": "paragraph",
          "text": "\"Secured with Blockchain\" sits under every signature and every order confirmation. In the admin portal, each agreement has a blockchain link next to view and download. Every transaction was planned to go on a blockchain, as part of the company's future plans."
        },
        {
          "kind": "heading",
          "text": "12. A brand inside a brand",
          "id": "a-brand-inside-a-brand"
        },
        {
          "kind": "paragraph",
          "text": "Repos Pay needed its own identity, but it had to sit inside the Repos apps. I designed the Repos Pay brand. I kept the Repos purple for the parent brand and gave Repos Pay its own blue, with a full set of blue and purple tones in the style sheet. The Repos Pay mark appears on every pump, order and card that uses credit, so the customer can see at a glance which orders are on credit."
        },
        {
          "kind": "heading",
          "text": "13. A moment of delight at the end",
          "id": "a-moment-of-delight"
        },
        {
          "kind": "paragraph",
          "text": "Placing an order ends with a short animation, not a plain message. On the web, it is a Lottie animation. In the app, it plays under \"Order Placed\", and the pump owner sees the same moment as \"Order Accepted\"."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-signature-after-1.jpg",
          "alt": "After: one signature component with three states: Draw, Type, and Upload (JPEG or PNG, up to 1 MB).",
          "width": 1600,
          "height": 381,
          "caption": "After: one component with three states"
        }
      ]
    },
    {
      "id": "from-finserv-to-repos-pay",
      "title": "From Finserv to Repos Pay",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The \"Old Alteration Versions\" page shows where the product started. It was first called Repos Finserv , with its own logo, and the score was the Diesel Score . The old onboarding explained two journeys: three steps to get a score (upload your documents, get your Diesel Score, done), and five steps to order. A \"Credit History with Repos Pay\" card showed dues, payments on time, incentive and interest rate."
        },
        {
          "kind": "paragraph",
          "text": "In the later version, the name became Repos Pay and the score became the Energy Score . The onboarding keeps the five order steps, and the document steps became a \"Get started\" list with a status on each document."
        },
        {
          "kind": "paragraph",
          "text": "The rename was a business decision. At the time, many companies were launching their own wallets, such as Amazon Pay. \"Repos Pay\" put the product in that family, and it gave the name room to grow with the company's future plans."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-old-onboarding-1.jpg",
          "alt": "The first version, Repos Finserv: its own logo, three steps to get a Diesel Score, five steps to order on credit, and two questions about the Diesel Score.",
          "width": 822,
          "height": 3314,
          "caption": "Before: Repos Finserv"
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-onboarding-app-1.jpg",
          "alt": "The later version, Repos Pay: the new logo, a Get started list with a status on each KYC document, five steps to order on credit, and two questions about the Energy Score.",
          "width": 822,
          "height": 3308,
          "caption": "After: Repos Pay"
        }
      ]
    },
    {
      "id": "the-partners-day",
      "title": "The partner's day",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Repos Pay sits inside the partner's daily work. The partner app has a small daily task: \"Update Diesel & Density for Today\", with the rate and the density, and one \"Set\" button. Then the Repos Pay dashboard shows total credit given, total payment received and the number of Repos Pay orders. Filters let the partner jump to pending decisions, Repos Pay orders or orders to deliver. I designed the full partner app as part of the revamp, including profile, business details, settings and notifications."
        },
        {
          "kind": "figure",
          "src": "https://dipeshgurav.com/assets/repos-pay-partner-app-1.jpg",
          "alt": "Three parts of the partner app: the daily card to update the diesel rate and density, the Repos Pay dashboard with total disbursed, total received and the number of Repos Pay orders, and the order list with filters for Pending Decision, Repos Pay and To Deliver.",
          "width": 1600,
          "height": 962,
          "caption": "The partner's day: today's diesel rate, the Repos Pay dashboard and the order filters."
        }
      ]
    },
    {
      "id": "outcome",
      "title": "Outcome",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "The revamped Repos delivery app and Repos Pay both went live. Customers could order diesel on credit from the app or the web. Pump owners could accept or reject each credit request and follow every payment. Repos managed every agreement, payment proof and issue from one portal."
        }
      ]
    },
    {
      "id": "what-i-learned",
      "title": "What I learned",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Learn the industry before the screens. I learned how the fuel business works from the inside: its thin margins, and how credit really works in it."
        },
        {
          "kind": "paragraph",
          "text": "Credit checks are part of the product. I learned how services like CIBIL and Experian are used inside a product. I also learned to work with digital KYC products and design them in our own style, so the checks felt like part of Repos."
        },
        {
          "kind": "paragraph",
          "text": "Many stakeholders, one product. Repos was my first project across many cross-functional domains. I worked with several stakeholders at the same time."
        },
        {
          "kind": "video",
          "src": "https://dipeshgurav.com/assets/repos-pay-order-placed.mp4",
          "poster": "https://dipeshgurav.com/assets/repos-pay-order-placed-poster.webp",
          "width": 824,
          "height": 1460,
          "caption": "Placing an order ends with a short animation: the Repos truck drives through the city, then a check mark confirms the order."
        }
      ]
    }
  ],
  "introNotes": [
    "Repos Pay is the credit service I designed from scratch to close that gap. A customer orders fuel, says how much credit they need and for how many days, and signs a digital agreement in the same flow. The pump owner sees the request and signs to accept it. Repos checks the customer's CIBIL score and runs a background check through a third-party firm. On that basis, Repos guarantees the transaction.",
    "In the same project, I revamped the main Repos delivery app and built Repos Pay into it. The work covers five surfaces: the customer web dashboard, the customer app, the partner web dashboard, the partner app, and the Repos admin portal. The revamped app and Repos Pay both went live."
  ]
};
