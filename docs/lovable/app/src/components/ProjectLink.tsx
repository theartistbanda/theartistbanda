import type { ComponentPropsWithoutRef } from "react";
import { Link } from "@tanstack/react-router";

// Normalize original portfolio addresses too, so old inline story links work.
export function ProjectLink({ href, target: _target, ...props }: ComponentPropsWithoutRef<"a">) {
  const path = href?.replace(/^https:\/\/dipeshgurav\.com(?=\/case-)/, "");
  switch (path) {
    case "/case-maestro": return <Link to="/case-maestro" {...props} />;
    case "/case-evaluateus": return <Link to="/case-evaluateus" {...props} />;
    case "/case-levelup": return <Link to="/case-levelup" {...props} />;
    case "/case-taskgpt-full": return <Link to="/case-taskgpt-full" {...props} />;
    case "/case-yourhour": return <Link to="/case-yourhour" {...props} />;
    case "/case-jego": return <Link to="/case-jego" {...props} />;
    case "/case-earlyfoods": return <Link to="/case-earlyfoods" {...props} />;
    case "/case-job-desk": return <Link to="/case-job-desk" {...props} />;
    case "/case-pattern-desk": return <Link to="/case-pattern-desk" {...props} />;
    case "/case-job-app-assistant": return <Link to="/case-job-app-assistant" {...props} />;
    case "/case-repos-pay": return <Link to="/case-repos-pay" {...props} />;
    case "/case-aatmnirbhar": return <Link to="/case-aatmnirbhar" {...props} />;
    default: return <a href={href} {...props} />;
  }
}
