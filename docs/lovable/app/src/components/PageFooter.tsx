import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { experience } from "@/lib/portfolio";
import { ProjectLink } from "./ProjectLink";

const footerCases = experience.flatMap((group) => group.cards).filter((card) =>
  !["Job Desk (Built with AI)", "Pattern Desk (Built with AI)", "Job App Assistant (Built with AI)"].includes(card.name));

export function PageFooter({ id, currentPath, backToTop }: { id: string; currentPath: string; backToTop: string }) {
  return (
      <footer className="case-footer">
        <div className="case-footer-columns">
          <nav className="footer-column" aria-labelledby={`${id}-menu-title`}>
            <h2 id={`${id}-menu-title`}>Menu</h2>
            <Link to="/about">About</Link>
            <a href="https://dipeshgurav.com/dipesh-gurav-cv.pdf" target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={12} aria-hidden="true" /></a>
            <a href="https://www.linkedin.com/in/dipeshgurav-design/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} aria-hidden="true" /></a>
            <a href="https://dribbble.com/dipeshgurav9" target="_blank" rel="noreferrer">Dribbble <ArrowUpRight size={12} aria-hidden="true" /></a>
            <a href="https://www.behance.net/dipesh_gurav" target="_blank" rel="noreferrer">Behance <ArrowUpRight size={12} aria-hidden="true" /></a>
          </nav>
          <nav id="footer-case-studies" className="footer-column case-footer-cases" aria-labelledby={`${id}-cases-title`}>
            <h2 id={`${id}-cases-title`}>Case Studies</h2>
            <div className="footer-case-list">{footerCases.map((card) => <ProjectLink key={card.name} href={card.href} rel="noreferrer" aria-current={card.href === currentPath ? "page" : undefined}>{card.name}</ProjectLink>)}</div>
          </nav>
          <div className="case-footer-contact"><span className="case-label">GOOD THINGS START WITH A CONVERSATION</span><h2>Let’s make it human.</h2><a className="case-hello" href="mailto:contact@dipeshgurav.com">Say hi <ArrowUpRight size={24} aria-hidden="true" /></a><a className="case-email" href="mailto:contact@dipeshgurav.com">contact@dipeshgurav.com</a><a className="case-email" href="tel:+447352673152">+44 7352673152</a></div>
        </div>
        <div className="case-legals"><span>© 2026 Dipesh Gurav</span><span>All rights, all wrongs reserved.</span><a href={backToTop}>Back to top ↑</a></div>
      </footer>
  );
}
