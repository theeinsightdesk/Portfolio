import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { SectionDots } from "@/components/layout/SectionDots";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Testimonials } from "@/components/sections/Testimonials";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { connectMarquee } from "@/data/marquees";
import { Sessions } from "@/components/sections/Sessions";
import { profile } from "@/data/profile";
import { getSessions, getTestimonials } from "@/lib/content";
import { navItems } from "@/lib/site";
import { buildStructuredData, toJsonLd } from "@/lib/structured-data";

export default function Home() {
  const s = getSessions();
  const t = getTestimonials();
  const hasSessions = !!s.featured || s.rest.length > 0;
  const hasTestimonials = t.length > 0;

  // Hide nav entries for empty sections
  const items = navItems.filter(
    (i) => (i.id !== "sessions" || hasSessions) && (i.id !== "testimonials" || hasTestimonials),
  ) as unknown as { id: string; label: string }[];

  return (
    <>
      <ScrollProgress />
      <SectionDots items={items} />
      <Navbar brand={profile.brand} items={items} />
      <main id="main">
        {/* first screen: hero + topics band always fill exactly one viewport (no sliver of the next section) */}
        <div className="curtain-hero flex min-h-svh flex-col">
          <Hero hasSessions={hasSessions} />
          <Marquee items={profile.topics} label="Topics we explore" />
        </div>
        <div className="relative z-10">
          <About />
          <Sessions />
          <Testimonials />
          <Marquee items={connectMarquee} variant="white" speed="slow" label="Let's connect" />
          <Contact />
        </div>
      </main>
      <Footer items={items} />
      <script
        type="application/ld+json"
        // toJsonLd escapes <, > and & so content can never close the script tag.
        dangerouslySetInnerHTML={{ __html: toJsonLd(buildStructuredData()) }}
      />
    </>
  );
}
