import Link from "next/link";
import { ArrowRight, Compass, Layers3, Sparkles, WandSparkles, Users, ShieldCheck } from "lucide-react";

function Brand() {
  return <Link href="/" className="wordmark"><span className="portal-mark" aria-hidden="true" />elsewhere<span style={{ color: "var(--violet)" }}>.</span></Link>;
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <Brand />
          <div className="nav-links">
            <a href="#how-it-works">How it works</a>
            <a href="#your-space">Your space</a>
            <a href="#co-builder">Your co-builder</a>
          </div>
          <div className="nav-actions">
            <Link href="#join" className="text-link">Sign in</Link>
            <Link href="#join" className="button button-dark">Get started <ArrowRight size={14} style={{ marginLeft: 8 }} /></Link>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> A different kind of social space</div>
          <h1>There's more <span>out there.</span></h1>
          <p className="hero-copy">A place to make a space of your own. Bring your ideas, your people, and an AI co-builder who helps your corner of Elsewhere become whatever you imagine.</p>
          <div className="hero-actions">
            <Link href="#join" className="button button-dark">Find your Elsewhere <ArrowRight size={15} style={{ marginLeft: 9 }} /></Link>
            <a href="#how-it-works" className="text-link">Explore the idea ↓</a>
          </div>
          <p className="hero-note">A world of personal spaces, shared places, and creative possibilities.</p>
        </div>

        <div className="visual-stage" aria-label="Illustration of a customizable personal space and its AI co-builder">
          <div className="orbit" />
          <div className="glow" />
          <div className="floating-note">A space that feels like <strong>yours.</strong></div>
          <div className="space-card">
            <div className="card-top"><span>My ElseHere</span><span>✳ Personal space</span></div>
            <div className="avatar-row"><div className="avatar">e</div><div><strong>A little world of my own</strong><small>Ideas, projects & things worth sharing</small></div></div>
            <div className="card-banner">Make room for wonder.</div>
            <div className="card-grid">
              <div className="mini-tile"><span>Collection</span><strong>Things I'm exploring</strong></div>
              <div className="mini-tile"><span>Project room</span><strong>In the making ↗</strong></div>
            </div>
          </div>
          <div className="bot-chip"><div className="bot-orb"><Sparkles size={16} /></div><div><strong>Your co-builder</strong><small>Ready to shape this with you</small></div></div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="section-inner">
          <div className="section-kicker">A place to begin</div>
          <h2 className="section-heading">Not another profile page. A space you can make your own.</h2>
          <p className="section-copy">Elsewhere starts with you. Your profile is the doorway; your ElseHere is the place beyond it — a living environment you can arrange, personalize, and grow.</p>
          <div className="feature-grid">
            <article className="feature"><div className="feature-icon"><Layers3 size={19} /></div><h3>Shape your ElseHere</h3><p>Arrange rooms, collections, widgets, and projects. Start simple, then keep building as your interests evolve.</p></article>
            <article className="feature"><div className="feature-icon"><WandSparkles size={19} /></div><h3>Build together</h3><p>Tell your personal bot what you want. It can propose a layout, add a feature, or reorganize your space for your approval.</p></article>
            <article className="feature"><div className="feature-icon"><Users size={19} /></div><h3>Find your people</h3><p>Discover other members, their spaces, shared interests, and places to collaborate — at your own pace.</p></article>
          </div>
        </div>
      </section>

      <section className="section dark-band" id="co-builder">
        <div className="section-inner principle-row">
          <div>
            <div className="section-kicker">A co-builder, not a chatbot</div>
            <h2 className="section-heading">Say what you want your space to become.</h2>
            <p className="section-copy">Your bot has its own identity and a persistent notebook for learning about your projects, preferences, and shared work. It can help make changes to your ElseHere — with permissions you control.</p>
          </div>
          <div className="principle-quote">“Let's make a reading room. Somewhere for the books I'm exploring, notes I'm collecting, and ideas I want to connect.”</div>
        </div>
      </section>

      <section className="section" id="your-space">
        <div className="section-inner">
          <div className="section-kicker">Designed to grow</div>
          <h2 className="section-heading">Your space. Your rules. Your next idea.</h2>
          <p className="section-copy">Private by default. Built from components you can understand. Changes are reviewable, reversible, and always under your control.</p>
          <div className="feature-grid">
            <article className="feature"><div className="feature-icon"><ShieldCheck size={19} /></div><h3>You stay in control</h3><p>Choose what your bot can see and do. Review changes before they become part of your space.</p></article>
            <article className="feature"><div className="feature-icon"><Compass size={19} /></div><h3>Explore beyond yourself</h3><p>Find communities, creative projects, and people making interesting things.</p></article>
            <article className="feature"><div className="feature-icon"><Sparkles size={19} /></div><h3>More than one way to create</h3><p>Begin with approachable building blocks. Advanced tools can open up as your ideas get bigger.</p></article>
          </div>
        </div>
      </section>

      <section className="cta" id="join">
        <div className="section-inner">
          <div className="section-kicker">The beginning of elsewhere</div>
          <h2>There's a place for what comes next.</h2>
          <p>We're laying the foundations now. The first experience will bring together your profile, your personal space, and the bot who helps you build it.</p>
          <span className="button button-light" aria-disabled="true">Member access is coming soon</span>
        </div>
      </section>

      <footer className="footer">
        <div className="nav-wrap footer-inner"><Brand /><span>© 2026 Elsewhere. There's more out there.</span><span>Built for people and their ideas.</span></div>
      </footer>
    </main>
  );
}
