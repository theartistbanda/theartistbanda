import { createFileRoute } from "@tanstack/react-router";
import { CaseStudy } from "@/components/CaseStudy";
import { study } from "@/lib/case-pattern-desk";

export const Route = createFileRoute("/case-pattern-desk")({
  head: () => ({ meta: [
    { title: study.name + " — Case study | Dipesh Gurav" },
    { name: "description", content: study.subtitle ?? study.intro },
    { property: "og:title", content: study.title ?? study.name },
    { property: "og:description", content: study.subtitle ?? study.intro },
    { property: "og:type", content: "article" },
    { property: "og:image", content: study.cover?.src },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: study.cover?.src },
  ] }),
  component: () => <CaseStudy content={study} />,
});
