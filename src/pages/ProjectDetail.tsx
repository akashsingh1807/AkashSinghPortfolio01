import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Calendar, Users, Target, CheckCircle2, Code2, Lightbulb, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { projectsData, fallbackImage } from '@/utils/projectUtils';
import type { ProjectType } from '@/utils/projectUtils';
import { useEffect, type ReactNode } from 'react';

const filmingEyeImage = (file: string) => `/images/filming-eye/${file}`;
const elevitoImage = (file: string) => `/images/elevito/${file}`;
const feedingTrendsImage = (file: string) => `/images/feeding-trends/${file}`;

const TextSection = ({ heading, highlight, children, variant }: { heading: string; highlight?: string; children: ReactNode; variant?: 'accent' }) => (
  <section className={`fe-section${variant === 'accent' ? ' fe-section-accent' : ''}`}>
    <div className="fe-container">
      <div className="fe-section-header">
        <h2 className="fe-section-title">
          {heading}
          {highlight ? <span className="fe-section-highlight">{highlight}</span> : null}
        </h2>
      </div>
      <div className="fe-section-content">{children}</div>
    </div>
  </section>
);

const ElevitoSection = ({ heading, children, variant }: { heading: string; children: ReactNode; variant?: 'accent' }) => (
  <section className={`el-section${variant === 'accent' ? ' el-section-accent' : ''}`}>
    <div className="el-container">
      <div className="el-section-header">
        <h2 className="el-section-title">{heading}</h2>
      </div>
      <div className="el-section-content">{children}</div>
    </div>
  </section>
);

const FeedingTrendsSection = ({ heading, children, variant }: { heading: string; children: ReactNode; variant?: 'accent' }) => (
  <section className={`ft-section${variant === 'accent' ? ' ft-section-accent' : ''}`}>
    <div className="ft-container">
      <div className="ft-section-header">
        <h2 className="ft-section-title">{heading}</h2>
      </div>
      <div className="ft-section-content">{children}</div>
    </div>
  </section>
);

const FeedingTrendsCaseStudy = ({ project }: { project: ProjectType }) => {
  const infoBlocks = [
    { title: 'Timeframe', content: <>December 2017 - August 2018<br />9 Months</> },
    { title: 'Tools', content: <>JavaScript, HTML, CSS,<br />Angular, Illustrator</> },
    { title: 'Role', content: <>Frontend Backend Software Engineer,<br />Focused Everywhere Not Graphic Design</> },
    { title: 'Team', content: <>Design and Marketing,<br />Feeding Trends</> }
  ];

  const problems = [
    'Clear structure and navigation flows',
    'Compelling visual design',
    'Great copy and tone of voice',
    'Thoughtful transitions and animations',
    'Website performance and speed',
    'Responsive experience across devices',
    'Enriched reading journeys',
    'Mobile-first approach',
    'Article recommendations',
    'Distinctive design aesthetics'
  ];

  const keyFocus = [
    'Research',
    'Content strategy alignment',
    'Responsive UX',
    'Design workshops',
    'Iterative prototyping',
    'Developer collaboration',
    'Brand identity extensions',
    'Motion exploration',
    'Testing with users',
    'Asset export',
    'Marketing coordination',
    'Community storytelling'
  ];

  const layoutOptions = [
    { file: 'ft-responsive-mockup.jpg', mobile: 'ft-responsive-mockup-mobile.jpg', caption: 'Responsive layout explorations for web and tablet.', alt: 'Feeding Trends responsive layout mocks' }
  ];

  const wireframes = [
    { file: 'ft-web-pages-wireframe.jpg', mobile: 'ft-web-pages-wireframe-mobile.jpg', caption: 'High-fidelity wireframes covering content and landing templates.', alt: 'Feeding Trends web page wireframes' }
  ];

  const webMockups = [
    { file: 'ft-web-mokup-1.jpg', alt: 'Feeding Trends homepage mockup' },
    { file: 'ft-web-mokup-2.jpg', alt: 'Feeding Trends article mockup' }
  ];

  const mobileScreens = [
    { file: 'ft-mobile-screen-1.jpg', mobile: 'ft-mobile-screen-1-mobile.jpg', alt: 'Feeding Trends mobile article experience' },
    { file: 'ft-mobile-screen-2.jpg', mobile: 'ft-mobile-screen-2-mobile.jpg', alt: 'Feeding Trends mobile discovery experience' }
  ];

  const fullScreen = [
    { file: 'ft-web-screen.jpg', mobile: 'ft-web-screen-mobile.jpg', alt: 'Feeding Trends full website screen' }
  ];

  const brandIdentity = [
    { file: 'ft-brand-identity.jpg', mobile: 'ft-brand-identity-mobile.jpg', alt: 'Feeding Trends brand identity rollout' },
    { file: 'ft-cup.jpg', mobile: 'ft-cup-mobile.jpg', alt: 'Feeding Trends branded merchandise' },
    { file: 'ft-design-system.jpg', alt: 'Feeding Trends design system guidelines' },
    { file: 'ft-happy-people.jpg', alt: 'Feeding Trends community moments' }
  ];

  return (
    <div className="feeding-page">
      <div className="ft-nav">
        <Link to="/project/10" className="ft-nav-link" aria-label="Previous project">
          <ArrowLeft className="ft-nav-icon" />
        </Link>
        <div className="ft-nav-counter">
          <span>11</span>
          <span>/</span>
          <span>12</span>
        </div>
        <Link to="/project/1" className="ft-nav-link" aria-label="Next project">
          <ArrowLeft className="ft-nav-icon ft-nav-icon-next" />
        </Link>
      </div>

      <div className="ft-back-bar">
        <Link to="/" className="ft-back-link">
          <ArrowLeft className="ft-back-icon" />
          Back to Portfolio
        </Link>
        <div className="ft-links">
          {project.liveUrl !== '#' ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Site</a>
          ) : null}
          {project.githubUrl && project.githubUrl !== '#' ? (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Source</a>
          ) : null}
        </div>
      </div>

      <section className="ft-hero ft-container">
        <div className="ft-meta">
          <span>December 2017 - August 2018</span>
          <span>feedingtrends.com</span>
          <span>Product Design</span>
        </div>
        <h1 className="ft-hero-title">Feeding Trends: Stories that make you think and rethink.</h1>
        <p className="ft-hero-subtitle">Creating a digital experience for budding writers and readers.</p>
        <div className="ft-hero-image">
          <img src={feedingTrendsImage('ft-hero-mockup-3.jpg')} alt="Feeding Trends hero mockup" />
        </div>
      </section>

      <section className="ft-info-strip">
        <div className="ft-container">
          <div className="ft-info-grid">
            {infoBlocks.map((block) => (
              <div key={block.title} className="ft-info-card">
                <h5>{block.title}</h5>
                <p>{block.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeedingTrendsSection heading="Preface" variant="accent">
        <p>
          Feeding Trends is an online media company shaping interactive journalism for emerging writers and readers. The team curates
          global stories that matter, striving to keep audiences engaged through thoughtful imagination, creation, and presentation.
        </p>
        <p>
          Their goal is to make conversations about culture, travel, and people happen everywhere—night outs, road trips, family gatherings—
          all through{' '}
          <a href="https://feedingtrends.com/" target="_blank" rel="noopener noreferrer" className="ft-inline-link">
            feedingtrends.com
          </a>
          .
        </p>
      </FeedingTrendsSection>

      <FeedingTrendsSection heading="From Humble Beginnings" variant="accent">
        <p>
          In 2017, seniors Yash Srivastava and Zainab Siddique invited me to refresh the Feeding Trends identity. What began with a logo
          exploration quickly evolved into a broader collaboration as we built a digital home for long-form stories.
        </p>
        <p>
          Balancing college schedules with sprints at the Feeding Trends office meant late nights, rapid iterations, and learning how to
          scale a side project into a growing media brand.
        </p>
      </FeedingTrendsSection>

      <section className="ft-quote">
        <blockquote>
          Bunking classes to ship new experiences while juggling academics was the beginning of something great.
        </blockquote>
      </section>

      <section className="ft-media-block">
        <div className="ft-container">
          <figure className="ft-image-card">
            <img src={feedingTrendsImage('ft-team-blue-3.jpg')} alt="Feeding Trends team in 2017" />
            <figcaption>Feeding Trends team, 2017</figcaption>
          </figure>
        </div>
      </section>

      <FeedingTrendsSection heading="Project Brief" variant="accent">
        <p>
          The first version of the website had traction but surfaced friction: performance issues, readability gaps, and limited
          storytelling flexibility. Redesigning from scratch meant defining objectives with the development team and aligning design
          decisions with marketing strategy.
        </p>
      </FeedingTrendsSection>

      <FeedingTrendsSection heading="Problems to Solve" variant="accent">
        <ul className="ft-list">
          {problems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </FeedingTrendsSection>

      <FeedingTrendsSection heading="Research and Ideation" variant="accent">
        <p>
          We ran collaborative workshops to prioritise content structure, performance considerations, and interaction patterns. Mind maps
          and wireframes helped the cross-functional team align on what the MVP needed to deliver.
        </p>
      </FeedingTrendsSection>

      <section className="ft-media-block">
        <div className="ft-container">
          <figure className="ft-image-card">
            <img src={feedingTrendsImage('ft-mindmap.jpg')} alt="Feeding Trends mind map" />
            <figcaption>Mind mapping the core journeys and content hierarchy.</figcaption>
          </figure>
        </div>
      </section>

      <section className="ft-quote">
        <blockquote>
          Making the mind map brought hidden clusters and relationships into focus, showing us where readers needed guidance.
        </blockquote>
      </section>

      <FeedingTrendsSection heading="Design Approach">
        <p>
          Content pages were the first priority, since most traffic arrived through shared article links. Competitive analysis and heuristic
          evaluations informed typographic scales, contrast ratios, and reading comfort.
        </p>
      </FeedingTrendsSection>

      <section className="ft-media-block">
        <div className="ft-container">
          <figure className="ft-image-card">
            <img src={feedingTrendsImage('ft-responsive-p.gif')} alt="Feeding Trends responsive prototype" />
          </figure>
        </div>
      </section>

      <FeedingTrendsSection heading="Layout Options">
        <p>
          Multiple responsive layouts were tested with writers, editors, and developers to balance storytelling with technical feasibility.
          Iterations focused on showcasing imagery, surfacing related reads, and keeping navigation intuitive across breakpoints.
        </p>
      </FeedingTrendsSection>

      <section className="ft-media-gallery">
        <div className="ft-container">
          <div className="ft-media-grid">
            {layoutOptions.map((item) => (
              <figure key={item.file} className="ft-media-card">
                <picture>
                  {item.mobile ? <source media="(max-width: 768px)" srcSet={feedingTrendsImage(item.mobile)} /> : null}
                  <img src={feedingTrendsImage(item.file)} alt={item.alt} />
                </picture>
                {item.caption ? <figcaption>{item.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FeedingTrendsSection heading="Visual Design" variant="accent">
        <p>
          With priorities aligned, high-fidelity mockups took shape—optimising readability, injecting brand personality, and choreographing
          content blocks for momentum. Prototypes in Adobe XD helped validate flows before handoff.
        </p>
      </FeedingTrendsSection>

      <section className="ft-media-gallery">
        <div className="ft-container">
          <div className="ft-media-grid">
            {wireframes.map((item) => (
              <figure key={item.file} className="ft-media-card">
                <picture>
                  {item.mobile ? <source media="(max-width: 768px)" srcSet={feedingTrendsImage(item.mobile)} /> : null}
                  <img src={feedingTrendsImage(item.file)} alt={item.alt} />
                </picture>
                {item.caption ? <figcaption>{item.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="ft-media-gallery">
        <div className="ft-container">
          <div className="ft-media-grid">
            {webMockups.map((item) => (
              <figure key={item.file} className="ft-media-card">
                <img src={feedingTrendsImage(item.file)} alt={item.alt} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="ft-media-gallery">
        <div className="ft-container">
          <div className="ft-media-grid">
            {mobileScreens.map((item) => (
              <figure key={item.file} className="ft-media-card">
                <picture>
                  {item.mobile ? <source media="(max-width: 768px)" srcSet={feedingTrendsImage(item.mobile)} /> : null}
                  <img src={feedingTrendsImage(item.file)} alt={item.alt} />
                </picture>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="ft-media-block">
        <div className="ft-container">
          {fullScreen.map((item) => (
            <figure key={item.file} className="ft-image-card">
              <picture>
                {item.mobile ? <source media="(max-width: 768px)" srcSet={feedingTrendsImage(item.mobile)} /> : null}
                <img src={feedingTrendsImage(item.file)} alt={item.alt} />
              </picture>
            </figure>
          ))}
        </div>
      </section>

      <FeedingTrendsSection heading="Brand Identity" variant="accent">
        <p>
          Beyond the product experience, the brand system scaled into print, merchandise, and marketing collateral. Templates, guidelines,
          and asset kits ensured consistency as the team grew.
        </p>
      </FeedingTrendsSection>

      <section className="ft-media-gallery">
        <div className="ft-container">
          <div className="ft-media-grid">
            {brandIdentity.map((item) => (
              <figure key={item.file} className="ft-media-card">
                <picture>
                  {item.mobile ? <source media="(max-width: 768px)" srcSet={feedingTrendsImage(item.mobile)} /> : null}
                  <img src={feedingTrendsImage(item.file)} alt={item.alt} />
                </picture>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FeedingTrendsSection heading="Key Focus Areas" variant="accent">
        <div className="ft-keyfocus-grid">
          {keyFocus.map((item) => (
            <div key={item} className="ft-keyfocus-item">✔ {item}</div>
          ))}
        </div>
      </FeedingTrendsSection>

      <FeedingTrendsSection heading="Learnings">
        <p>
          The redesign showed how iterative collaboration can elevate storytelling platforms. Performance improved, content consumption
          grew, and the cross-functional rhythm between design, marketing, and engineering became a blueprint for future releases.
        </p>
      </FeedingTrendsSection>

      <section className="ft-quote ft-quote-final">
        <blockquote>
          It is the people who make everything worthwhile—the collective energy kept the momentum alive long after launch.
        </blockquote>
      </section>
    </div>
  );
};

const ElevitoCaseStudy = ({ project }: { project: ProjectType }) => {
  const infoBlocks = [
    { title: 'Timeframe', content: <>October 2018 - March 2019<br />5 Month</> },
    { title: 'Tools', content: <>JavaScript, HTML, CSS, Angular,<br />React, Node.js, Illustrator</> },
    { title: 'Role', content: <>Frontend Backend Software Engineer,<br />Full Stack Development, Order Pizza</> },
    { title: 'Team', content: <>Shekhar, Govind, Fahad, Abhishek,<br />Saurabh, Yash, Zainab and Me</> }
  ];

  const researchImages = [
    { file: 'elevito-ideation-1.jpg', alt: 'Elevito ideation sketches' },
    { file: 'elevito-ideation-2.jpg', alt: 'Elevito research boards' }
  ];

  const wireframes = [
    { file: 'elevito-wireframe-cyan.jpg', mobile: 'elevito-wireframe-cyan-mobile.jpg', caption: 'Initial layout and website theme.', alt: 'Elevito wireframe exploration with cyan palette' },
    { file: 'elevito-wireframe-final.jpg', mobile: 'elevito-wireframe-final-mobile.jpg', caption: 'Final layout: Updated hero image and thumbnail later on.', alt: 'Elevito final wireframe layout' }
  ];

  const mobileShowcase = [
    { file: 'elevito-web-mobile-1.jpg', mobile: 'elevito-web-mobile-1-mobile.jpg', caption: 'Elevito: Mobile hero screen set 1.', alt: 'Elevito mobile hero screen set 1' },
    { file: 'elevito-web-mobile-2.jpg', mobile: 'elevito-web-mobile-2-mobile.jpg', caption: 'Elevito: Mobile hero screen set 2.', alt: 'Elevito mobile hero screen set 2' }
  ];

  const webShowcase = [
    { file: 'elevito-web-1.jpg', alt: 'Elevito website homepage exploration' },
    { file: 'elevito-web-2.jpg', alt: 'Elevito website presentation layout' },
    { file: 'elevito-web-3.jpg', alt: 'Elevito website responsive view' }
  ];

  const finalAssets = [
    { file: 'elevito-design-system.jpg', alt: 'Elevito design system overview' },
    { file: 'elevito-usage-guide.jpg', mobile: 'elevito-usage-guide-mobile.jpg', alt: 'Elevito branding usage guide' },
    { file: 'elevito-team-pic.jpg', mobile: 'elevito-team-pic-mobile.jpg', alt: 'Elevito team photograph' },
    { file: 'elevito-contact.jpg', mobile: 'elevito-contact-mobile.jpg', alt: 'Elevito contact mockup' }
  ];

  const keyFocus = [
    'Research',
    'Ideation',
    'Taking design meetings',
    'Collaborating with developers',
    'Creative direction',
    'Drank lots of IceTea',
    'Exporting assets',
    'Wireframing',
    'Testing with users',
    'Creating a design system',
    'Branding',
    'Defending UX decisions'
  ];

  return (
    <div className="elevito-page">
      <div className="el-nav">
        <Link to="/project/9" className="el-nav-link" aria-label="Previous project">
          <img src={elevitoImage('img-arrow.svg')} alt="Previous project" className="el-nav-arrow el-nav-arrow-prev" />
        </Link>
        <div className="el-nav-counter">
          <span>10</span>
          <span>/</span>
          <span>12</span>
        </div>
        <Link to="/project/11" className="el-nav-link" aria-label="Next project">
          <img src={elevitoImage('img-arrow.svg')} alt="Next project" className="el-nav-arrow" />
        </Link>
      </div>

      <div className="el-back-bar">
        <Link to="/" className="el-back-link">
          <ArrowLeft className="el-back-icon" />
          Back to Portfolio
        </Link>
        <div className="el-links">
          {project.liveUrl !== '#' ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Site</a>
          ) : null}
          {project.githubUrl && project.githubUrl !== '#' ? (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Source</a>
          ) : null}
        </div>
      </div>

      <section className="el-hero el-container">
        <div className="el-meta">
          <span>October 2018 - March 2019</span>
          <span>elevito.com</span>
          <span>Product Design</span>
        </div>
        <h1 className="el-hero-title">Elevito: The making of a design company from college dreams to a real-world creative agency.</h1>
        <p className="el-hero-subtitle">Building a design-driven brand from scratch while learning, experimenting, and pushing creative boundaries.</p>
        <div className="el-hero-image">
          <picture>
            <source media="(max-width: 768px)" srcSet={elevitoImage('elevito-hero-mobile.jpg')} />
            <img src={elevitoImage('elevito-hero.jpg')} alt="Elevito hero visual" />
          </picture>
        </div>
      </section>

      <section className="el-info-strip">
        <div className="el-container">
          <div className="el-info-grid">
            {infoBlocks.map((block) => (
              <div key={block.title} className="el-info-card">
                <h5>{block.title}</h5>
                <p>{block.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ElevitoSection heading="Preface" variant="accent">
        <p>
          Elevito is a digital design agency based in India, founded by some of my close friends, including Yash Srivastava and me. Digital design was the primary motivation behind its creation. We happened to have skills and passion for digital product design and development.
        </p>
        <p>
          With little knowledge but a lot of enthusiasm for learning, we aimed to create a small agency where we could work together on digital products for the clients we onboarded.
        </p>
      </ElevitoSection>

      <ElevitoSection heading="The Making of Elevito" variant="accent">
        <p>
          The idea of Elevito started around 2017 while I was still pursuing Computer Science Engineering in Lucknow. Some of my friends were highly skilled in web development, and we all wanted to work on something meaningful together. One night, an opportunity came my way under the guidance of a senior, and we grabbed it.
        </p>
        <p>
          Coming up with the name Elevito was a challenge in itself. It was envisioned as a design company dedicated to delivering high-quality content that brands truly deserve. The journey began in my seventh semester when my friends and I decided to build something of our own.
        </p>
        <p>
          We started to envision how the Elevito brand would look. The first step as a designer was to create its brand identity and start working on the website design. After multiple iterations and creative explorations, a split-layout visual caught my attention, forming the foundation of Elevito&apos;s design concept.
        </p>
        <p>
          It was an opportunity for us to challenge our creativity without fixing any constraints or barriers.
        </p>
      </ElevitoSection>

      <section className="el-quote">
        <blockquote>
          The goal was to create a showcase website where we could present our work to potential clients, demonstrating that we were the right team for their needs.
        </blockquote>
      </section>

      <ElevitoSection heading="Website Ideation and Research" variant="accent">
        <p>
          After initial paper wireframe sketches and feedback from other designers, we iterated on layouts that were both fun and as fluid as possible. We evaluated each idea with the development team to ensure feasibility before moving forward.
        </p>
      </ElevitoSection>

      <section className="el-research-gallery">
        <div className="el-container">
          <div className="el-research-grid">
            {researchImages.map((item) => (
              <figure key={item.file} className="el-research-card">
                <img src={elevitoImage(item.file)} alt={item.alt} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ElevitoSection heading="Art Direction + Design" variant="accent">
        <p>
          Once the layout and content strategy were in place, it was time to define a theme and color palette. A gradient theme with a bold shade of red became the primary signature for the brand.
        </p>
      </ElevitoSection>

      <section className="el-gradient-callout el-gradient-blue">
        <div className="el-gradient-inner">
          <h3>Go Beyond</h3>
          <img src={elevitoImage('go-beyond.svg')} alt="Go Beyond icon" />
        </div>
      </section>

      <section className="el-media-gallery">
        <div className="el-container">
          <div className="el-media-grid">
            {wireframes.map((item) => (
              <figure key={item.file} className="el-media-card">
                <picture>
                  {item.mobile ? <source media="(max-width: 768px)" srcSet={elevitoImage(item.mobile)} /> : null}
                  <img src={elevitoImage(item.file)} alt={item.alt} />
                </picture>
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="el-gradient-callout el-gradient-sunset">
        <div className="el-gradient-inner">
          <h3>Think Deeper</h3>
          <img src={elevitoImage('heart.svg')} alt="Heart icon" />
        </div>
      </section>

      <ElevitoSection heading="Visual Design" variant="accent">
        <p>
          After multiple iterations and refinements, we finalized a structured layout for the pages. Collaborating closely with developers and content writers, we shaped a narrative that brought the experience to life.
        </p>
      </ElevitoSection>

      <section className="el-gradient-callout el-gradient-sunset">
        <div className="el-gradient-inner">
          <h3>Reimagine</h3>
          <img src={elevitoImage('reimagine.svg')} alt="Reimagine icon" />
        </div>
      </section>

      <section className="el-media-gallery">
        <div className="el-container">
          <div className="el-media-grid">
            {mobileShowcase.map((item) => (
              <figure key={item.file} className="el-media-card">
                <picture>
                  {item.mobile ? <source media="(max-width: 768px)" srcSet={elevitoImage(item.mobile)} /> : null}
                  <img src={elevitoImage(item.file)} alt={item.alt} />
                </picture>
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="el-video">
        <div className="el-container">
          <div className="el-video-frame">
            <video autoPlay loop muted playsInline>
              <source src={elevitoImage('elevito-logo-motion.mp4')} type="video/mp4" />
            </video>
            <img src={elevitoImage('elevito-logo-motion-2.gif')} alt="Elevito logo motion" />
          </div>
        </div>
      </section>

      <section className="el-web-gallery">
        <div className="el-container">
          <div className="el-web-grid">
            {webShowcase.map((item) => (
              <figure key={item.file} className="el-web-card">
                <img src={elevitoImage(item.file)} alt={item.alt} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="el-aside-gallery">
        <div className="el-container">
          <div className="el-aside-grid">
            {finalAssets.map((item) => (
              <figure key={item.file} className="el-aside-card">
                <picture>
                  {item.mobile ? <source media="(max-width: 768px)" srcSet={elevitoImage(item.mobile)} /> : null}
                  <img src={elevitoImage(item.file)} alt={item.alt} />
                </picture>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ElevitoSection heading="Key Focus Areas" variant="accent">
        <div className="el-keyfocus-grid">
          {keyFocus.map((item) => (
            <div key={item} className="el-keyfocus-item">✔ {item}</div>
          ))}
        </div>
      </ElevitoSection>

      <ElevitoSection heading="Learnings">
        <p>
          Elevito happened during my college time and became a powerful learning curve. From curating projects to keeping the momentum alive, the journey taught us perseverance, collaboration, and the value of collective enthusiasm.
        </p>
      </ElevitoSection>

      <section className="el-quote el-quote-final">
        <blockquote>
          Ideas do not come out fully formed. They only become clear as you work on them. You just have to get started.
        </blockquote>
      </section>
    </div>
  );
};

const FilmingEyeCaseStudy = ({ project }: { project: ProjectType }) => {
  const infoBlocks = [
    { title: 'Timeframe', content: <>April 2018- May 2018<br />2 Month</> },
    { title: 'Tools', content: <>JavaScript, HTML, CSS, Angular,<br />Illustrator, React, Node.js</> },
    { title: 'Role', content: <>Frontend Backend Software Engineer,<br />Full Stack Development</> },
    { title: 'Team', content: <>Dev: Shekhar, Boss: Yash Srivastava,<br />Content Writer: Zainab Siddique, engineer- of course me</> }
  ];

  const researchImages = ['elevito-ideation-1.jpg', 'elevito-ideation-2.jpg'];

  const brandingImages = [
    { file: 'branding1.jpg' },
    { file: 'branding2.jpg' },
    { file: 'branding3.jpg', wide: true },
    { file: 'branding5.png', wide: true },
    { file: 'branding6.jpg', wide: true }
  ];

  const galleryImages = [
    'gallery-1.jpg',
    'gallery-2.jpg',
    'gallery-3.jpg',
    'gallery-4.jpg',
    'gallery-5.jpg',
    'gallery-6.jpg',
    'gallery-7.jpg',
    'gallery-8.jpg',
    'gallery-9.jpg',
    'gallery-10.jpg',
    'gallery11.jpg',
    'gallery-6.jpg'
  ];

  const initialIterations = ['filmingeye-initial-web-1.jpg', 'filmingeye-initial-web-2.jpg'];

  const finalShowcase = ['filmingeye-web-1.jpg', 'filmingeye-web-2.jpg', 'filmingeye-web-3.jpg', 'filmingeye-web-4.jpg', 'filmingeye-web-5.jpg'];

  const keyFocusItems = [
    'Research',
    'Ideation',
    'Taking Design Meetings',
    'Collaborating with developer',
    'Making Post for social Media',
    'Lots of IceTea',
    'Exporting Assets',
    'Wireframe',
    'Testing with users',
    'Creating A design System',
    'Branding',
    'Identy Design',
    'Defending UX Decisions',
    'Pop and un-pop things'
  ];

  return (
    <div className="filming-eye-page">
      <div className="fe-nav">
        <Link to="/project/8" className="fe-nav-link" aria-label="Previous project">
          <img src={filmingEyeImage('previous-icon.svg')} alt="Previous project" />
        </Link>
        <div className="fe-nav-counter">
          <span>09</span>
          <span>/</span>
          <span>12</span>
        </div>
        <Link to="/project/10" className="fe-nav-link" aria-label="Next project">
          <img src={filmingEyeImage('next-icon.svg')} alt="Next project" />
        </Link>
      </div>

      <div className="fe-back-bar">
        <Link to="/" className="fe-back-link">
          <ArrowLeft className="fe-back-icon" />
          Back to Portfolio
        </Link>
        <div className="fe-links">
          {project.liveUrl !== '#' ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Site</a>
          ) : null}
          {project.githubUrl && project.githubUrl !== '#' ? (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">Source</a>
          ) : null}
        </div>
      </div>

      <section className="fe-hero fe-container">
        <div className="fe-meta">
          <span>Dec 2018</span>
          <span>filmingeye.com</span>
          <span>Product Design</span>
        </div>
        <h1 className="fe-hero-title">Designing Web Experience for a film production studio</h1>
        <p className="fe-hero-subtitle">Creating web identity from scratch</p>
        <div className="fe-hero-image">
          <picture>
            <source media="(max-width: 768px)" srcSet={filmingEyeImage('fehero3-mobile.jpg')} />
            <img src={filmingEyeImage('fehero3.jpg')} alt="Filming Eye laptop mockup" />
          </picture>
        </div>
      </section>

      <section className="fe-info-strip">
        <div className="fe-container">
          <div className="fe-info-grid">
            {infoBlocks.map((block) => (
              <div key={block.title} className="fe-info-card">
                <h5>{block.title}</h5>
                <p>{block.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TextSection heading="Preface" variant="accent">
        <p>
          Filming eye is a film production studio based in Lucknow. They do photography, short films, music videos, advertisements shoots. Basically things that can be captured with camera and of course their existing team skills. Filming eye have got some headlines in news in the past about their commendable work and nominations of their videos in different film competitions. The team comprised of talented people who with their camera and skills were able to produce breathtaking works. People knew me already. So they kind of wanted me to work on their website.
        </p>
        <p>
          Basically the brief was clear: design a simple, clean and elegant showcase website. But also an especially recognizable and branded ‘Easy Tiger’ website with key values like boldness and modernity.
        </p>
      </TextSection>

      <section className="fe-quote">
        <blockquote>
          Brief: design a simple, clean and elegant single page website. But also an especially recognizable and branded ‘Filming Eye’ website with key values like boldness and modernity.
        </blockquote>
      </section>

      <TextSection heading="Challenges" variant="accent">
        <p>
          1. The first thing that I came around was that there was no existing branding.<br />
          2. They did have an existing logo but that could not be used on the web. It was raster, big, not cool. No way it was possible to use that on web.<br />
          3. No copywriter, no information architecture.<br />
          Designing grid for project section.<br /><br />
          Previously, Filming Eye had had very little digital presence, so everything had to be created from scratch. Nice for me but it meant a large amount of strategic and graphic work. I had a very small amount of brand assets and communication materials around the products.
        </p>
      </TextSection>

      <TextSection heading="Ideation and Research" variant="accent">
        <p>
          A lot of things got cleared what we wanted and what we do not. After sticking to things we liked and deleting things we do not need on the website.
        </p>
      </TextSection>

      <section className="fe-research-gallery">
        <div className="fe-container">
          <div className="fe-research-grid">
            {researchImages.map((file) => (
              <div key={file} className="fe-research-card">
                <img src={filmingEyeImage(file)} alt="Ideation exploration" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <TextSection heading="Branding" variant="accent">
        <p>
          From the very beginning of the design process, it was our goal to work on a dark mode website. It contains a lot of red.
        </p>
      </TextSection>

      <section className="fe-branding">
        <div className="fe-container">
          <div className="fe-branding-grid">
            {brandingImages.map((item) => (
              <figure key={item.file} className={item.wide ? 'fe-branding-wide' : ''}>
                <img src={filmingEyeImage(item.file)} alt="Filming Eye branding exploration" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <TextSection heading="Photography/Imagery">
        <p>
          I worked closely with Filming Eye Team to create and sort photos from photoshoots. Photos that showcase the meticulous detail and design of their work across all photography style to showcase the photos in a way that truly reflects their talents and make wow effect on website visitor.
        </p>
      </TextSection>

      <section className="fe-gallery">
        <div className="fe-container">
          <div className="fe-gallery-grid">
            {galleryImages.map((file, index) => (
              <div key={`${file}-${index}`} className="fe-gallery-item">
                <img src={filmingEyeImage(file)} alt="Filming Eye gallery" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <TextSection heading="Web Design" variant="accent">
        <p>Putting all these things into website.</p>
      </TextSection>

      <TextSection heading="First Iteration" variant="accent">
        <p>
          The first iteration was designed by my junior designer. He worked really hard and came up with a great layout and which made almost most of the things we needed in and that we do not needed.
        </p>
        <p>
          Before being given into development there was this huge gap of like 6 months. After this long time when I looked back with my fellow designer Aakash. We did not like it much. A lot of things needed retouch. The work seemed sloppy. So all the things needed retouch. In a way I changed almost everything except the dark theme and colour and content architecture.
        </p>
      </TextSection>

      <section className="fe-full-images">
        <div className="fe-container">
          {initialIterations.map((file) => (
            <div key={file} className="fe-full-image">
              <img src={filmingEyeImage(file)} alt="Filming Eye initial layout" />
            </div>
          ))}
        </div>
      </section>

      <section className="fe-full-images">
        <div className="fe-container">
          <div className="fe-full-image">
            <img src={filmingEyeImage('fe-mockup.jpg')} alt="Filming Eye mockup" />
          </div>
        </div>
      </section>

      <TextSection heading="Here we go! Final final design." variant="accent">
        <p>
          The first iteration was designed by my junior designer. He worked really hard and came up with a great layout and which made almost most of the things we needed in and that we do not needed.
        </p>
        <p>
          Before being given into development there was this huge gap of like 6 months. After this long time when I looked back with my fellow designer Aakash. We did not like it much. A lot of things needed retouch. The work seemed sloppy. So all the things needed retouch. In a way I changed almost everything except the dark theme and colour and content architecture.
        </p>
      </TextSection>

      <section className="fe-web-showcase">
        <div className="fe-container">
          <div className="fe-web-grid">
            {finalShowcase.map((file) => (
              <div key={file} className="fe-web-item">
                <img src={filmingEyeImage(file)} alt="Filming Eye final website" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fe-standalone-text">
        <div className="fe-container">
          <p>
            We started this project with the ambition to create a different experience, something meaningful and timeless. To achieve this, it was important to focus on a strong concept around nature and all it has to offer. The idea of the
          </p>
        </div>
      </section>

      <TextSection heading="Final output" variant="accent">
        <p>The website is no more online. Here is the video of the website after final deployment.</p>
      </TextSection>

      <section className="fe-prototype">
        <div className="fe-prototype-frame">
          <iframe
            src="https://player.vimeo.com/video/364763264?title=0&byline=0&portrait=0"
            allow="autoplay; fullscreen"
            allowFullScreen
            title="Filming Eye prototype"
          />
        </div>
      </section>

      <TextSection heading="Technology" variant="accent">
        <p>
          There was this one evening, when Shekhar sent me test link for the website. When I visited the website I could not believe myself. I just felt so proud and amazing. The parallax effect, smooth transition, smooth mouse wheel scroll, and fade effect. It was just amazing. To see your design into reality is so satisfying.
        </p>
        <p>
          I was actively collaborated in the development process, did not code any line of code. Though I was able to know how and what language and plugins were used to create such an awesome single page website.
        </p>
        <p>
          The technologies used to make this little magic happen:<br />
          1. CSS3<br />
          2. HTML 5<br />
          3. jQuery<br />
          4. Larawel (backend)<br />
          5. AOS.js (For scroll transitions)<br />
          6. Parallax.js (Image parallax effect)<br />
          7. easescroll.js (Smooth mouse wheel scrolling)<br />
          8. Actual Humans
        </p>
      </TextSection>

      <TextSection heading="Stuff I did" variant="accent">
        <div className="fe-keyfocus-grid">
          {keyFocusItems.map((item) => (
            <div key={item} className="fe-keyfocus-item">✔ {item}</div>
          ))}
        </div>
      </TextSection>

      <TextSection heading="Learnings">
        <p>
          During my work on Filming Eye, it happened many times when I asked for certain things, assets, photographs, on which my further design depends. I really really got feedback very late at time of meltdown. When these things happen, patience is key. Stay patient and trust the process.
        </p>
      </TextSection>

      <section className="fe-quote fe-quote-final">
        <blockquote>Don’t be afraid to show your vulnerability. Be transparent with your team. Trust your Developer.</blockquote>
      </section>
    </div>
  );
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const project = projectsData.find((p) => p.id === Number(id));

  const currentIndex = projectsData.findIndex((p) => p.id === Number(id));
  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : projectsData[projectsData.length - 1];
  const nextProject = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1] : projectsData[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  if (project.id === 11) {
    return <FeedingTrendsCaseStudy project={project} />;
  }

  if (project.id === 10) {
    return <ElevitoCaseStudy project={project} />;
  }

  if (project.id === 9) {
    return <FilmingEyeCaseStudy project={project} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex justify-between items-center py-4 px-6 border-b bg-background/95 backdrop-blur">
        {prevProject ? (
          <Link to={`/project/${prevProject.id}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors" aria-label="Previous project">
            <ChevronLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Previous</span>
          </Link>
        ) : (
          <div className="w-20" />
        )}
        <div className="text-sm font-medium">
          <span>{currentIndex + 1}</span>
          <span className="text-muted-foreground"> / </span>
          <span>{projectsData.length}</span>
        </div>
        {nextProject ? (
          <Link to={`/project/${nextProject.id}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors" aria-label="Next project">
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-5 w-5" />
          </Link>
        ) : (
          <div className="w-20" />
        )}
      </div>

      <div className="flex justify-between items-center py-3 px-6 bg-muted/30">
        <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
        <div className="flex gap-4">
          {project.liveUrl !== '#' ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">Live Site</a>
          ) : null}
          {project.githubUrl && project.githubUrl !== '#' ? (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">Source</a>
          ) : null}
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-end">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                View Code
              </a>
            </Button>
            <Button size="sm" asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Live Demo
              </a>
            </Button>
          </div>
        </div>
      </header>

      <section className="container py-12 md:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                {project.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-sm px-3 py-1">
                  {tag}
                </Badge>
              ))}
            </div>

            {project.attribution ? (
              <p className="text-sm text-muted-foreground italic border-l-2 border-primary pl-4">
                {project.attribution}
              </p>
            ) : null}
          </div>

          <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl border">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = fallbackImage;
              }}
            />
          </div>
        </div>
      </section>

      <Separator />

      <section className="container py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Project Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">What It Was</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    This project started as a challenge to address specific business needs in the industry.
                    The initial state involved legacy systems with limited scalability, manual processes,
                    and fragmented data management. The existing solution was unable to meet the growing
                    demands of modern users and lacked integration capabilities.
                  </p>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold text-lg mb-2">What I Built</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I developed a comprehensive solution leveraging modern technologies and best practices.
                    The new system features a microservices architecture, RESTful APIs, cloud-native deployment,
                    and enhanced security measures. The solution provides seamless integration, real-time data
                    processing, and an intuitive user interface that significantly improves the user experience.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Key Features & Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Scalable Architecture:</span>
                      <span className="text-muted-foreground"> Implemented microservices architecture that can handle 10x traffic increase</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Performance Optimization:</span>
                      <span className="text-muted-foreground"> Reduced API response time by 60% through caching and query optimization</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Security Enhancement:</span>
                      <span className="text-muted-foreground"> Implemented OAuth 2.0, JWT authentication, and data encryption at rest and in transit</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">Cloud Integration:</span>
                      <span className="text-muted-foreground"> Deployed on AWS/Azure with auto-scaling, load balancing, and disaster recovery</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">CI/CD Pipeline:</span>
                      <span className="text-muted-foreground"> Automated testing and deployment reducing release time by 70%</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-semibold">User Experience:</span>
                      <span className="text-muted-foreground"> Redesigned UI/UX resulting in 40% increase in user engagement</span>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  Technical Implementation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Backend Architecture</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Built with Java/Spring Boot using microservices pattern. Implemented RESTful APIs with
                    proper versioning, error handling, and documentation using Swagger/OpenAPI. Used Hibernate
                    for ORM with optimized queries and connection pooling.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Database Design</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Utilized PostgreSQL/MySQL with normalized schema design. Implemented database indexing,
                    partitioning, and replication for high availability. Used Redis for caching frequently
                    accessed data.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">DevOps & Deployment</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Containerized applications using Docker and orchestrated with Kubernetes. Set up CI/CD
                    pipelines with Jenkins/GitHub Actions. Implemented monitoring with Prometheus and Grafana.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Challenges & Solutions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-2 border-primary pl-4 space-y-2">
                  <h4 className="font-semibold">Challenge: Legacy System Migration</h4>
                  <p className="text-muted-foreground text-sm">
                    <span className="font-medium">Solution:</span> Implemented a phased migration approach with
                    parallel running systems, comprehensive data validation, and rollback mechanisms to ensure
                    zero downtime during transition.
                  </p>
                </div>
                <div className="border-l-2 border-primary pl-4 space-y-2">
                  <h4 className="font-semibold">Challenge: Performance Bottlenecks</h4>
                  <p className="text-muted-foreground text-sm">
                    <span className="font-medium">Solution:</span> Conducted thorough performance profiling,
                    implemented database query optimization, added caching layers, and introduced asynchronous
                    processing for heavy operations.
                  </p>
                </div>
                <div className="border-l-2 border-primary pl-4 space-y-2">
                  <h4 className="font-semibold">Challenge: Scalability Requirements</h4>
                  <p className="text-muted-foreground text-sm">
                    <span className="font-medium">Solution:</span> Redesigned architecture to use microservices,
                    implemented horizontal scaling with load balancers, and utilized cloud-native services for
                    auto-scaling based on demand.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Project Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Timeline</p>
                    <p className="text-sm text-muted-foreground">6-12 months</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Team Size</p>
                    <p className="text-sm text-muted-foreground">5-10 members</p>
                  </div>
                </div>
                <Separator />
                <div className="flex items-start gap-3">
                  <Code2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">My Role</p>
                    <p className="text-sm text-muted-foreground">Senior Software Engineer</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Technologies Used</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    View Source Code
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16 border-t">
        <h2 className="text-3xl font-bold mb-8">More Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projectsData
            .filter((p) => p.id !== project.id)
            .slice(0, 3)
            .map((relatedProject) => (
              <Card
                key={relatedProject.id}
                className="group cursor-pointer hover:shadow-lg transition-all duration-300"
                onClick={() => navigate(`/project/${relatedProject.id}`)}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={relatedProject.image}
                    alt={relatedProject.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = fallbackImage;
                    }}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {relatedProject.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {relatedProject.description}
                  </p>
                </CardContent>
              </Card>
            ))}
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
