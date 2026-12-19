<script lang="ts">
  import { profile } from '#lib/data/portfolio.ts';

  let status = $state('');

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message) {
      status = 'Please complete your name, email and message.';
      return;
    }

    const subjectLine = subject || `Portfolio inquiry from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;

    status = 'Opening your email app…';
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(body)}`;
  }
</script>

<div class="form-card">
  <p class="eyebrow form-eyebrow">Send a message</p>
  <h3>Let's talk.</h3>
  <p class="hint">Fill this in and your email app will open with the message ready to send.</p>

  <form onsubmit={handleSubmit}>
    <div class="row">
      <label>
        <span>Name</span>
        <input name="name" type="text" autocomplete="name" required placeholder="Your name" />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" autocomplete="email" required placeholder="you@example.com" />
      </label>
    </div>

    <label>
      <span>Subject</span>
      <input name="subject" type="text" placeholder="What's this about?" />
    </label>

    <label>
      <span>Message</span>
      <textarea name="message" rows="4" required placeholder="Tell me a little about your idea…"></textarea>
    </label>

    <div class="form-footer">
      <button class="btn btn-acid" type="submit">Open email <span aria-hidden="true">→</span></button>
      <p class="note">Nothing is stored on this site.</p>
    </div>

    {#if status}
      <p class="status" role="status" aria-live="polite">{status}</p>
    {/if}
  </form>
</div>

<style>
  .form-card {
    margin-top: 48px;
    border: 3px solid var(--bg);
    background: var(--bg);
    color: var(--text);
    padding: 32px;
    box-shadow: 6px 6px 0 var(--accent-2);
  }

  .form-eyebrow {
    color: var(--accent);
  }

  h3 {
    margin-top: 10px;
    font-size: 1.75rem;
  }

  .hint {
    margin-top: 8px;
    color: var(--text-muted);
    font-size: 0.9rem;
  }

  form {
    display: grid;
    gap: 18px;
    margin-top: 28px;
  }

  .row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  label {
    display: grid;
    gap: 8px;
  }

  label > span {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  input,
  textarea {
    width: 100%;
    border: 2px solid var(--border);
    border-radius: 0;
    background: #ffffff;
    padding: 11px 12px;
    font-family: var(--font-sans);
    font-size: 0.92rem;
    color: var(--text);
    resize: vertical;
  }

  input:focus,
  textarea:focus {
    outline: 3px solid var(--accent);
    outline-offset: 1px;
  }

  .form-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
  }

  .note {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
  }

  .status {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--accent);
  }

  @media (max-width: 639px) {
    .form-card {
      padding: 24px;
      box-shadow: 4px 4px 0 var(--accent-2);
    }

    .row {
      grid-template-columns: 1fr;
    }
  }
</style>
