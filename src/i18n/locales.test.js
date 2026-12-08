import { describe, expect, it } from 'vitest';
import en from './locales/en';
import pt from './locales/pt';
import ja from './locales/ja';
import { SUPPORTED_LANGUAGES } from './index';
import { projects } from '../data/projects';
import {
  aboutFolders,
  aboutJourney,
  aboutProcess,
  aboutSkills,
  aboutStudying,
} from '../data/about';
import { indexEntries } from '../data/sections';
import { sections } from '../data/sections';
import { contactLinks } from '../data/profile';

const locales = { en, pt, ja };

// Achata { a: { b: 'x' } } em { 'a.b': 'x' }; arrays contam como valor.
function flatten(obj, prefix = '') {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(acc, flatten(value, path));
    } else {
      acc[path] = value;
    }
    return acc;
  }, {});
}

function placeholders(value) {
  return [...String(value).matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]).sort();
}

const flat = Object.fromEntries(
  Object.entries(locales).map(([lng, messages]) => [lng, flatten(messages)]),
);
const enKeys = Object.keys(flat.en).sort();

describe('locales', () => {
  it('cobre todos os idiomas suportados', () => {
    expect(Object.keys(locales).sort()).toEqual([...SUPPORTED_LANGUAGES].sort());
  });

  describe.each(['pt', 'ja'])('%s', (lng) => {
    it('tem exatamente as mesmas chaves que en', () => {
      expect(Object.keys(flat[lng]).sort()).toEqual(enKeys);
    });

    it('usa as mesmas interpolações que en', () => {
      for (const key of enKeys) {
        expect(placeholders(flat[lng][key]), key).toEqual(placeholders(flat.en[key]));
      }
    });

    it('usa os mesmos tipos de valor que en', () => {
      for (const key of enKeys) {
        expect(Array.isArray(flat[lng][key]), key).toBe(Array.isArray(flat.en[key]));
      }
    });
  });

  it('não tem textos vazios', () => {
    for (const [lng, messages] of Object.entries(flat)) {
      for (const [key, value] of Object.entries(messages)) {
        const values = Array.isArray(value) ? value : [value];
        for (const text of values) expect(String(text).trim(), `${lng}:${key}`).not.toBe('');
      }
    }
  });
});

describe('dados com tradução', () => {
  const required = [
    ...projects.flatMap(({ id }) => [
      `projects.list.${id}.category`,
      `projects.list.${id}.description`,
    ]),
    ...aboutFolders.flatMap(({ id }) => [
      `about.folders.${id}.title`,
      `about.folders.${id}.short`,
      `about.folders.${id}.desc`,
    ]),
    ...aboutSkills.map(({ id }) => `about.skills.${id}`),
    ...aboutJourney.flatMap((id) => [`about.journey.${id}.title`, `about.journey.${id}.text`]),
    ...aboutProcess.map((id) => `about.process.${id}`),
    ...aboutStudying.map(({ id }) => `about.studying.${id}`),
    ...sections.flatMap(({ id }) => [`${id}.eyebrow`, `nav.${id}`]),
    ...indexEntries.map(({ labelKey }) => labelKey),
    ...contactLinks.map(({ id }) => `contact.${id}`),
  ];

  it.each(required)('%s existe em en', (key) => {
    expect(flat.en).toHaveProperty([key]);
  });

  it('não tem tradução de projeto que não existe em data/projects.js', () => {
    expect(Object.keys(en.projects.list).sort()).toEqual(projects.map(({ id }) => id).sort());
  });
});
