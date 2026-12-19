<script lang="ts">
  import { experiences } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';
</script>

<section id="experience" class="section" aria-labelledby="experience-title">
  <p class="eyebrow">Where I've worked</p>
  <h2 id="experience-title" class="section-title">Experience</h2>

  <div class="timeline">
    <div class="timeline-rail" aria-hidden="true"></div>

    {#each experiences as job, index (job.company + job.period)}
      <article class="job" use:reveal style:--delay={`${index * 80}ms`}>
        <div class="marker" aria-hidden="true"></div>
        <div class="job-head">
          <h3>{job.role}</h3>
          <p class="period">{job.period}</p>
        </div>
        <p class="company">{job.company} <span>· {job.location}</span></p>
        <ul>
          {#each job.bullets as bullet (bullet)}
            <li>{bullet}</li>
          {/each}
        </ul>
      </article>
    {/each}
  </div>
</section>

<style>
  .section-title {
    margin-top: 12px;
  }

  .timeline {
    position: relative;
    margin-top: 40px;
    padding-left: 32px;
  }

  .job {
    position: relative;
    padding-bottom: 40px;
  }

  .job:last-child {
    padding-bottom: 0;
  }

  .marker {
    position: absolute;
    left: -38px;
    top: 7px;
    width: 15px;
    height: 15px;
    border-radius: 999px;
    border: 2px solid var(--bg);
    background: var(--accent);
  }

  .job-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px 16px;
  }

  .job-head h3 {
    font-size: 1.125rem;
  }

  .period,
  .company span {
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.8125rem;
  }

  .company {
    margin-top: 6px;
    color: var(--text);
    font-size: 0.9375rem;
  }

  ul {
    margin: 14px 0 0;
    padding-left: 18px;
    color: var(--text-muted);
    font-size: 0.9375rem;
  }

  li + li {
    margin-top: 6px;
  }

  li::marker {
    color: var(--accent);
  }

  @media (max-width: 639px) {
    .timeline {
      padding-left: 20px;
    }

    .timeline-rail,
    .marker {
      display: none;
    }
  }
</style>
