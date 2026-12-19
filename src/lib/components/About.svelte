<script lang="ts">
  import { education, profile, skillGroups } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';

  const icons = ['{}', '<>', 'DB', '//'];
</script>

<section id="about" class="section" aria-labelledby="about-title" use:reveal>
  <div class="app-shell">
    <div class="section-head">
      <div>
        <p class="eyebrow">01 / About</p>
        <h2 id="about-title">A little{' '}<br />about me</h2>
      </div>
      <p class="lead">
        Micro-frontends, data-heavy dashboards, SSO and offline-first apps — built with care for
        maintainable code and measurable UI improvements.
      </p>
    </div>

    <div class="about-top">
      <div class="bio-box">
        <p class="bio-main">{profile.summary}</p>
        <p class="bio-secondary">
          My recent work spans micro-frontends at scale, data-heavy dashboards, Keycloak SSO and
          offline-first apps. I prefer small, focused components and code that the next person can
          understand quickly. I also contributed bug fixes and features to open-source projects
          during HacktoberFest 2020–2021.
        </p>
      </div>

      <aside class="edu-box" aria-label="Education">
        <p class="eyebrow">Education</p>
        <h3>{education.degree}</h3>
        <p class="school">{education.school}</p>
        <p class="period">{education.period}</p>
        <p class="gpa">GPA {education.gpa}</p>
        <div class="coursework">
          <span class="label">Relevant coursework</span>
          <div class="pills">
            {#each education.coursework as course (course)}
              <span class="pill">{course}</span>
            {/each}
          </div>
        </div>
      </aside>
    </div>

    <div class="skills-grid">
      {#each skillGroups as group, index (group.label)}
        <div class="skill-cell">
          <span class="skill-icon" aria-hidden="true">{icons[index]}</span>
          <h3>{group.label}</h3>
          <div class="pills">
            {#each group.items as item (item)}
              <span class="pill">{item}</span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .section-head {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    align-items: end;
    gap: 32px;
  }

  .section-head h2 {
    margin-top: 12px;
  }

  .lead {
    max-width: 46ch;
    padding-bottom: 6px;
    color: var(--text-muted);
    font-size: 0.98rem;
  }

  .about-top {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 24px;
    margin-top: 40px;
  }

  .bio-box,
  .edu-box {
    border: 3px solid var(--border);
    box-shadow: var(--shadow);
    padding: 32px;
  }

  .bio-box {
    background: var(--bg-elevated);
  }

  .bio-main {
    font-size: 1.08rem;
    color: var(--text);
  }

  .bio-secondary {
    margin-top: 16px;
    color: var(--text-muted);
    font-size: 0.95rem;
  }

  .edu-box {
    background: var(--accent-2);
  }

  .edu-box h3 {
    margin-top: 12px;
    font-size: 1.2rem;
    line-height: 1.15;
  }

  .school {
    margin-top: 10px;
    font-weight: 600;
  }

  .period,
  .gpa {
    margin-top: 2px;
    font-family: var(--font-mono);
    font-size: 0.8rem;
  }

  .coursework {
    margin-top: 20px;
    border-top: 2px solid var(--border);
    padding-top: 16px;
  }

  .label {
    display: block;
    margin-bottom: 10px;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .edu-box .pill {
    background: var(--bg);
  }

  .skills-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 40px;
    border: 3px solid var(--border);
    background: var(--bg-elevated);
    box-shadow: var(--shadow);
  }

  .skill-cell {
    padding: 26px 28px 28px;
    border-right: 3px solid var(--border);
    border-bottom: 3px solid var(--border);
  }

  .skill-cell:nth-child(2n) {
    border-right: 0;
  }

  .skill-cell:nth-last-child(-n + 2) {
    border-bottom: 0;
  }

  .skill-icon {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 2px solid var(--border);
    background: var(--accent-2);
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 600;
  }

  .skill-cell h3 {
    margin: 16px 0 12px;
    font-size: 1.05rem;
    letter-spacing: -0.01em;
  }

  @media (max-width: 899px) {
    .section-head {
      grid-template-columns: 1fr;
      align-items: start;
      gap: 16px;
    }

    .about-top {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 639px) {
    .skills-grid {
      grid-template-columns: 1fr;
    }

    .skill-cell {
      border-right: 0;
      border-bottom: 3px solid var(--border);
    }

    .skill-cell:last-child {
      border-bottom: 0;
    }

    .bio-box,
    .edu-box {
      padding: 24px;
    }
  }
</style>
