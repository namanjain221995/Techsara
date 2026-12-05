import Link from "next/link";

/**
 * The one site footer: statement, four columns, base line. Used directly by the React
 * pages; the HTML pages in /content carry the same markup. Only pages that exist are
 * linked. Styles are in app/brand-chrome.css.
 */
export default function SiteFooter() {
  return (
    <footer className="footer tsf" id="site-footer">
      <div className="container">
        <p className="tsf-statement">
          <span>The right talent.</span> <span>The right technology.</span> <em>Real business impact.</em>
        </p>
        <nav className="tsf-columns" aria-label="Footer">
          <div>
            <h2 className="tsf-heading">Staffing</h2>
            <ul className="tsf-links">
              <li><Link href="/solutions/talent">Talent Solutions</Link></li>
              <li><Link href="/solutions/team">Team Solutions</Link></li>
              <li><Link href="/solutions/project">Project Solutions</Link></li>
              <li><Link href="/solutions/international">International Talent Solutions</Link></li>
              <li><Link href="/solutions" className="tsf-more">Compare models</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="tsf-heading">AI services</h2>
            <ul className="tsf-links">
              <li><Link href="/services/generative-ai">Generative AI and LLM systems</Link></li>
              <li><Link href="/services/ai-agents">AI agents and workflow automation</Link></li>
              <li><Link href="/services/document-ai">Document AI and OCR</Link></li>
              <li><Link href="/services/computer-vision">Computer vision</Link></li>
              <li><Link href="/services/mlops">MLOps and evaluation</Link></li>
              <li><Link href="/services/cloud-deployment">Cloud AI deployment</Link></li>
              <li><Link href="/services/on-premise">On-premise and air-gapped AI</Link></li>
              <li><Link href="/services" className="tsf-more">All services</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="tsf-heading">Company</h2>
            <ul className="tsf-links">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/articles">Insights</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/life-at-techsara">Life at Techsara</Link></li>
              <li><Link href="/jobsearch">Open roles</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="tsf-heading">Offices</h2>
            <ul className="tsf-offices">
              <li><strong>Frisco, TX</strong><span>8668 John Hickman Pkwy, Suite 903</span><span>Frisco, TX 75034</span></li>
              <li><strong>Warren, NJ</strong><span>15 Independence Blvd</span><span>Warren, NJ 07059</span></li>
              <li><strong>India</strong><span>Ahmedabad · Noida</span></li>
            </ul>
            <ul className="tsf-links tsf-contact">
              <li><a href="mailto:hello@techsarasolutions.com?cc=sales@techsarasolutions.com">hello@techsarasolutions.com</a></li>
              <li><a href="tel:+13234866123">(323) 486-6123</a></li>
            </ul>
          </div>
        </nav>
        <div className="tsf-base">
          <Link href="/" className="tsf-brand" aria-label="Techsara home"><span className="tsf-mark" aria-hidden="true"></span>TECHSARA</Link>
          <p className="tsf-legal">&copy; 2021–2026 Techsara Solutions, Inc. All rights reserved.</p>
          <ul className="tsf-baselinks">
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/eula">EULA</Link></li>
            <li><a href="https://www.linkedin.com/company/techsara-solutions/about" target="_blank" rel="noopener noreferrer" aria-label="Techsara on LinkedIn (opens in a new tab)"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 110 4 2 2 0 010-4z" /></svg></a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
