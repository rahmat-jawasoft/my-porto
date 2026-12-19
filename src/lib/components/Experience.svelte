<script lang="ts">
  import { experiences } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';
</script>

<section id="experience" class="section" aria-labelledby="experience-title">
  <div class="app-shell">
    <div class="section-head">
      <div>
        <p class="eyebrow">02 / Experience</p>
        <h2 id="experience-title">Where I've{' '}<br />worked</h2>
      </div>
      <p class="lead">
        Five roles across product companies, education and current engineering work — from
        payments and supply chain to internal tools.
      </p>
    </div>

    <div class="jobs">
      {#each experiences as job, index (job.company + job.period)}
        <article class="job-card card-hover" use:reveal style:--delay={`${index * 80}ms`}>
          <div class="job-top">
            <span class="job-index">{String(index + 1).padStart(2, '0')}</span>
            <span class="period">{job.period}</span>
          </div>

          <div class="job-body">
            <div class="job-main">
              <h3>{job.role}</h3>
              <p class="company">{job.company}</p>
              <p class="location">{job.location}</p>
            </div>

            <ul class="bullets">
              {#each job.bullets as bullet (bullet)}
                <li>
                  {#each bullet.split(/(#\d+)/) as part, partIndex (partIndex)}
                    {#if part.startsWith('#')}
                      <span class="issue">{part}</span>
                    {:else}{part}{/if}
                  {/each}
                </li>
              {/each}
            </ul>
          </div>
        </article>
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

  .jobs {
    display: grid;
    gap: 24px;
    margin-top: 40px;
  }

  .job-card {
    background: var(--bg-elevated);
    padding: 26px 32px 30px;
  }

  .job-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding-bottom: 16px;
    margin-bottom: 22px;
    border-bottom: 2px solid var(--border);
  }

  .job-index {
    background: var(--accent);
    color: #ffffff;
    padding: 3px 9px;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
  }

  .period {
    border: 1.5px solid var(--border);
    background: var(--accent-2);
    padding: 3px 10px;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  .job-body {
    display: grid;
    grid-template-columns: 0.9fr 1.6fr;
    gap: 32px;
  }

  .job-main h3 {
    font-size: clamp(1.3rem, 2.2vw, 1.7rem);
    line-height: 1.05;
  }

  .company {
    margin-top: 10px;
    font-weight: 600;
    line-height: 1.4;
  }

  .location {
    margin-top: 4px;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  .bullets {
    display: grid;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
    color: var(--text-muted);
    font-size: 0.95rem;
  }

  .bullets li {
    position: relative;
    padding-left: 20px;
  }

  .bullets li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.62em;
    width: 7px;
    height: 7px;
    background: var(--accent);
  }

  .issue {
    font-family: var(--font-mono);
    font-size: 0.9em;
    font-weight: 600;
    color: var(--accent);
    white-space: nowrap;
  }

  @media (max-width: 899px) {
    .section-head {
      grid-template-columns: 1fr;
      align-items: start;
      gap: 16px;
    }

    .job-body {
      grid-template-columns: 1fr;
      gap: 18px;
    }
  }

  @media (max-width: 639px) {
    .job-card {
      padding: 22px;
    }
  }
</style>
