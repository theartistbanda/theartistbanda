import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  return <header className="site-header page-width shared-header">
    <Link to="/" className="wordmark"><span className="identity-dot" aria-hidden="true" />Dipesh Gurav</Link>
    <nav aria-label="Main navigation">
      <Link to="/about" className="nav-about">About</Link>
      <a href="#footer-case-studies">Case Studies <ArrowDown size={13} aria-hidden="true" /></a>
      <a href="https://dipeshgurav.com/dipesh-gurav-cv.pdf" target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={14} aria-hidden="true" /></a>
      <a href="mailto:contact@dipeshgurav.com">Let’s talk <ArrowUpRight size={14} aria-hidden="true" /></a>
    </nav>
  </header>;
}