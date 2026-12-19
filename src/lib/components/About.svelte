<script lang="ts">
  import { education, profile, skillGroups } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';
</script>

<section id="about" class="section" aria-labelledby="about-title" use:reveal>
  <p class="eyebrow">About me</p>
  <h2 id="about-title" class="section-title">A little about me</h2>

  <div class="about-grid">
    <div class="about-copy">
      <p>{profile.summary}</p>
      <p class="about-secondary">
        My recent work spans micro-frontends at scale, data-heavy dashboards, Keycloak SSO and
        offline-first apps. I prefer small, focused components and code that the next person can
        understand quickly.
      </p>

      <div class="skills">
        {#each skillGroups as group (group.label)}
          <div class="skill-row">
            <h3>{group.label}</h3>
            <div class="skill-items">
              {#each group.items as item (item)}
                <span class="pill">{item}</span>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>

    <aside class="edu-card" aria-label="Education">
      <p class="eyebrow">Education</p>
      <h3>{education.degree}</h3>
      <p class="school">{education.school}</p>
      <p class="period">{education.period}</p>
      <p class="gpa">GPA {education.gpa}</p>
      <div class="coursework">
        <span class="label">Relevant coursework</span>
        <div class="skill-items">
          {#each education.coursework as course (course)}
            <span class="pill">{course}</span>
          {/each}
        </div>
      </div>
    </aside>
  </div>
</section>

<style>
  .section-title {
    margin-top: 12px;
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 48px;
    margin-top: 40px;
  }

  .about-copy > p {
    max-width: 68ch;
    color: var(--text);
  }

  .about-secondary {
    margin-top: 16px !important;
    color: var(--text-muted) !important;
  }

  .skills {
    margin-top: 40px;
    display: grid;
    gap: 24px;
  }

  .skill-row h3 {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: 10px;
  }

  .skill-items {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .edu-card {
    align-self: start;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--bg-elevated);
    padding: 24px;
  }

  .edu-card h3 {
    margin-top: 12px;
    font-size: 1.125rem;
  }

  .school {
    margin-top: 8px;
    color: var(--text);
  }

  .period,
  .gpa {
    margin-top: 4px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.8125rem;
  }

  .coursework {
    margin-top: 24px;
    border-top: 1px solid var(--border);
    padding-top: 20px;
  }

  .label {
    display: block;
    margin-bottom: 10px;
    color: var(--text-muted);
    font-size: 0.8125rem;
  }

  @media (max-width: 1023px) {
    .about-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }
</style>
