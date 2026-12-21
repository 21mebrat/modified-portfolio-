import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { AddisClock } from "@/components/AddisClock";
import type { PortfolioContent } from "@/lib/i18n/types";
import { siteConfig } from "@/lib/site";

export function HeroSection({ hero }: { hero: PortfolioContent["hero"] }) {
  return (
    <section className="hero-folio hairline-b">
      <div className="editorial-container">
        <div className="folio-meta">
          <span>Personal portfolio / 01</span>
          <span className="folio-meta-location"><AddisClock /> · Addis Ababa</span>
        </div>
        <div className="folio-grid">
          <div className="folio-copy">
            <p className="folio-kicker"><span aria-hidden="true" /> Full-Stack Software Engineer</p>
            <h1>Mebrat <em>Matebie.</em></h1>
            <p className="folio-statement">Engineering dependable systems and editorial web platforms.</p>
            <p className="folio-intro">{hero.intro}</p>
            <div className="folio-actions">
              <Link href="#work" className="folio-primary">Explore selected work <ArrowDownRight size={18} aria-hidden="true" /></Link>
              <a href={siteConfig.cvPath} download className="folio-secondary"><Download size={17} aria-hidden="true" /> Download CV</a>
            </div>
          </div>
          <figure className="folio-portrait">
            <div className="portrait-stage">
              <svg className="portrait-drawing" viewBox="0 0 400 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="0.8">
                  {[0, 1, 2, 3, 4, 5].map((n) => <path key={n} d={`M ${26+n*10} 460 V 204 Q ${26+n*10} ${112+n*10} 200 ${35+n*12} Q ${374-n*10} ${112+n*10} ${374-n*10} 204 V 460`} />)}
                  <path d="M0 72 H400 M0 204 H400 M0 340 H400 M200 0 V460 M12 16 h22 M23 5 v22 M366 16 h22 M377 5 v22" />
                </g>
              </svg>
              <Image src="/homeMebrat.png" alt={hero.portraitAlt} fill priority sizes="(max-width: 767px) 90vw, 38vw" className="portrait-image" />
              <span className="portrait-index">FIG. 01</span>
            </div>
            <figcaption><span>Mebrat Matebie</span><span> Addis Ababa, ET <ArrowUpRight size={13} aria-hidden="true" /></span></figcaption>
          </figure>
        </div>
        <div className="folio-bottom">
          <span>Focus <strong>TypeScript · React · Node.js</strong></span>
          <span>Practice <strong>Institutional systems · Publishing</strong></span>
          <a href="#work">Selected work <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
