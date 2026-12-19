import { createFileRoute } from "@tanstack/react-router";
import { CaseStudy } from "@/components/CaseStudy";
import { maestro } from "@/lib/maestro";

const title = "Maestro — A conversation, not another dashboard | Dipesh Gurav";
const description = "Designing an AI assistant inside Google Chat: research, conversation design, decisions and outcomes. A case study by Dipesh Gurav.";

export const Route = createFileRoute("/case-maestro")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:image", content: "https://dipeshgurav.com/assets/maestro-hero-poster.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://dipeshgurav.com/assets/maestro-hero-poster.webp" },
    ],
  }),
  component: () => <CaseStudy content={maestro} />,
});