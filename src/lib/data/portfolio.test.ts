import { describe, expect, it } from 'vitest';
import { experiences, profile, projects, skillGroups } from './portfolio';

describe('portfolio content', () => {
  it('contains exactly seven curated projects and five experiences', () => {
    expect(projects).toHaveLength(7);
    expect(experiences).toHaveLength(5);
    expect(skillGroups).toHaveLength(4);
  });

  it('puts the current JawaSoft role first', () => {
    expect(experiences[0]).toMatchObject({
      role: 'Software Engineer',
      company: 'JawaSoft',
      period: 'Mar 2025 – Present'
    });
    expect(profile.statItems[0].value).toBe('5+');
    expect(experiences[0].bullets).toHaveLength(5);
    expect(experiences[0].bullets[0]).toContain('realtime Chat');
    expect(experiences[0].bullets.join(' ')).toContain('GTM/GA4');
    expect(experiences[0].bullets.join(' ')).not.toMatch(/#\d+/);
    expect(experiences[0].bullets.join(' ')).not.toMatch(/20\d\d/);
    expect(experiences[0].bullets.join(' ')).not.toMatch(/JSSteady|App Review Guidelines|Large Photo Plaque/);
  });

  it('shows the intended projects', () => {
    expect(projects.map((project) => project.title)).toEqual([
      'Makan',
      'dkriuk-apps',
      'pokemon-awesome',
      'order-management-app',
      'Github-Repositories-Explorer',
      'ask-by-rahmat',
      'Ethereum-Evote'
    ]);
    expect(projects[0].description).toContain('makanofficial.com');
    expect(projects[1].description).toContain('two-way Supabase sync');
    expect(profile.statItems[1].value).toBe('7');
  });

  it('adds a live demo link only to projects with a working deployment', () => {
    expect(projects.filter((project) => project.demo)).toHaveLength(3);
    expect(projects.find((project) => project.title === 'Makan')?.demo).toBe(
      'https://www.makanofficial.com'
    );
    expect(projects.find((project) => project.title === 'dkriuk-apps')?.demo).toBeUndefined();
    expect(projects.find((project) => project.title === 'pokemon-awesome')?.demo).toBeUndefined();
    expect(projects.find((project) => project.title === 'order-management-app')?.demo).toBeUndefined();
    expect(projects.find((project) => project.title === 'Ethereum-Evote')?.demo).toBeUndefined();
  });

  it('uses real repository and demo URLs', () => {
    for (const project of projects) {
      expect(project.repo.startsWith('https://github.com/')).toBe(true);
      if (project.demo) expect(project.demo.startsWith('https://')).toBe(true);
    }
  });

  it('uses the approved contact values', () => {
    expect(profile.email).toBe('adityaqudaedah@gmail.com');
    expect(profile.phoneHref).toBe('tel:+6285973162728');
    expect(profile.phoneLabel).toBe('+62 859-7316-2728');
    expect(profile.github).toHaveLength(2);
    expect(profile.linkedin).toBe('https://www.linkedin.com/in/rahmatadityaqudaedah');
    expect(profile.cvUrl).toBe('/rahmat-aditya-qudaedah-cv.pdf');
  });
});
