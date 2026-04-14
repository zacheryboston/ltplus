"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="page">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-grid" />

      <nav className="nav">
        <div className="nav-logo">
          <span className="logo-mark">LT+</span>
          <div className="logo-text">
            <span>LT+ Racing</span>
            <small>Coach Kenny Meyer</small>
          </div>
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#coach">Coach</a>
          <a href="#team">Team</a>
          <a href="#join" className="nav-cta">
            Join LT+
          </a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy reveal-up">
          <p className="eyebrow">TRIATHLON COACHING • COMMUNITY • PERFORMANCE</p>

          <h1>
            <span></span>
            <br />
            <span>LT+ Racing</span>
          </h1>

          <p className="hero-text">
            Individual coaching. Team energy. A modern triathlon program built
            for athletes who want more than a plan. Under Coach Kenny, you do
            not just get coached. You become part of LT+ Racing.
          </p>

          <div className="hero-actions">
            <a href="#join" className="btn btn-primary">
              Join The Team
            </a>
            <a href="#about" className="btn btn-secondary">
              Explore LT+
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <strong>1:1</strong>
              <span>Personal coaching</span>
            </div>
            <div className="stat-card">
              <strong>TEAM</strong>
              <span>Built-in race community</span>
            </div>
            <div className="stat-card">
              <strong>ENDURE</strong>
              <span>Swim • Bike • Run</span>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal-fade">
          <div className="hero-image-stack">
            <div className="hero-card hero-card-main float-card">
              <Image
                src="/kenonbike.png"
                alt="LT+ Racing athlete cycling"
                fill
                className="img-cover"
                priority
              />
              <div className="image-overlay image-overlay-strong" />
              <div className="image-badge">Race stronger</div>
            </div>

            <div className="hero-card hero-card-small hero-card-top drift-card">
              <Image
                src="/finishline.png"
                alt="LT+ Racing athlete finishing a race"
                fill
                className="img-cover"
              />
              <div className="image-overlay" />
            </div>

            <div className="hero-card hero-card-small hero-card-bottom drift-card-delay">
              <Image
                src="/kenandfriends.png"
                alt="Coach Kenny Meyer and team community"
                fill
                className="img-cover"
              />
              <div className="image-overlay" />
            </div>
          </div>
        </div>
      </section>

      <section className="brand-strip reveal-up">
        <div className="brand-pill">Coach Kenny Meyer</div>
        <div className="brand-pill">LT+ Racing Team</div>
        <div className="brand-pill">Triathlon Coaching</div>
        <div className="brand-pill">Community Driven</div>
        <div className="brand-pill">Race Day Ready</div>
      </section>

      <section id="about" className="section about-section">
        <div className="section-heading reveal-up">
          <p className="eyebrow">WHY LT+ RACING</p>
          <h2>More than coaching. A team built around progress.</h2>
          <p>
            LT+ Racing is where structure meets belonging. The training is
            intentional. The expectations are high. The environment is built to
            help athletes improve with support, accountability, and identity.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card reveal-up">
            <div className="feature-number">01</div>
            <h3>Personalized coaching</h3>
            <p>
              Training built around your life, fitness, goals, and race
              calendar rather than a generic template.
            </p>
          </article>

          <article className="feature-card reveal-up">
            <div className="feature-number">02</div>
            <h3>Team identity</h3>
            <p>
              When you work with Kenny, you race as LT+ Racing. You are part of
              something bigger than yourself.
            </p>
          </article>

          <article className="feature-card reveal-up">
            <div className="feature-number">03</div>
            <h3>Accountability + support</h3>
            <p>
              Consistency wins in triathlon. LT+ gives you direction,
              motivation, and community from training to race day.
            </p>
          </article>
        </div>
      </section>

      <section id="coach" className="section coach-section">
        <div className="coach-layout">
          <div className="coach-image-wrap reveal-fade">
            <div className="coach-image-card">
              <Image
                src="/kenandfriends.png"
                alt="Coach Kenny Meyer with athletes"
                fill
                className="img-cover"
              />
              <div className="image-overlay image-overlay-strong" />
            </div>
          </div>

          <div className="coach-copy reveal-up">
            <p className="eyebrow">HEAD COACH</p>
            <h2>Kenny Meyer</h2>
            <p>
              Coach Kenny Meyer leads LT+ Racing with a focus on smart training,
              real relationships, and long-term athlete development. The goal is
              not just to survive race day. It is to become a stronger,
              more confident athlete in every phase of triathlon.
            </p>
            <p>
              From first-timers to ambitious racers, Kenny brings structure,
              perspective, and belief to the process. The coaching is serious,
              but the team culture makes the work sustainable and fun.
            </p>

            <div className="coach-points">
              <div className="mini-card">Structured programming</div>
              <div className="mini-card">Race-focused preparation</div>
              <div className="mini-card">Supportive team culture</div>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="section team-section">
        <div className="team-top reveal-up">
          <p className="eyebrow">THE TEAM EXPERIENCE</p>
          <h2>Built for athletes who want to belong and compete.</h2>
          <p>
            LT+ Racing blends coaching and community into one experience. You
            train hard, show up with purpose, and race under a team banner that
            means something.
          </p>
        </div>

        <div className="team-gallery">
          <div className="gallery-card large reveal-fade">
            <Image
              src="/finishline2.png"
              alt="Athlete crossing the finish line"
              fill
              className="img-cover"
            />
            <div className="image-overlay image-overlay-strong" />
            <div className="gallery-copy">
              <span>Finish line moments</span>
              <h3>Earned together</h3>
            </div>
          </div>

          <div className="gallery-column">
            <div className="gallery-card reveal-up">
              <Image
                src="/kenonbike.png"
                alt="Athlete cycling in race position"
                fill
                className="img-cover"
              />
              <div className="image-overlay" />
              <div className="gallery-copy">
                <span>Bike strength</span>
                <h3>Ride with confidence</h3>
              </div>
            </div>

            <div className="gallery-card reveal-up">
              <Image
                src="/finishline.png"
                alt="Athlete finishing a race event"
                fill
                className="img-cover"
              />
              <div className="image-overlay" />
              <div className="gallery-copy">
                <span>Race day identity</span>
                <h3>Show up as LT+</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="section cta-section reveal-up">
        <div className="cta-panel">
          <div className="cta-copy">
            <p className="eyebrow">JOIN LT+ RACING</p>
            <h2>Get coached by Kenny. Race with the team.</h2>
            <p>
              Whether you are training for your first triathlon or chasing a
              breakthrough performance, LT+ Racing gives you expert guidance and
              a team to grow with.
            </p>
          </div>

          <div className="cta-actions">
            <a href="mailto:coach@ltplusracing.com" className="btn btn-primary">
              Apply To Join
            </a>
            <a href="#coach" className="btn btn-secondary">
              Meet The Coach
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}