import { defineField, defineType } from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  groups: [
    { name: 'gate', title: 'Gate Video', default: true },
    { name: 'intro', title: 'Intro Section' },
    { name: 'brand', title: 'Brand Story' },
    { name: 'cta', title: 'Call to Action' },
    { name: 'meta', title: 'Site-wide' },
  ],
  fields: [
    // ── gate ──
    defineField({
      name: 'gateVideo', type: 'file', group: 'gate',
      options: { accept: 'video/mp4' },
      description: 'The palace gate opening video. Keep under 3MB.',
    }),
    defineField({
      name: 'gateWordmark', type: 'string', group: 'gate',
      initialValue: 'NOOR·E·FLAMES',
    }),
    defineField({
      name: 'gateTagline', type: 'string', group: 'gate',
      initialValue: 'Where Fragrance Meets Flames',
    }),
    defineField({
      name: 'gateMidText', type: 'string', group: 'gate',
      initialValue: 'Luxury inspired by nature. Crafted with passion.',
      description: 'Shown as the gate cracks open',
    }),
    defineField({
      name: 'gateEndText', type: 'string', group: 'gate',
      initialValue: 'Remembered through fragrance',
      description: 'Shown as the gate is fully open',
    }),

    // ── intro ──
    defineField({ name: 'introEyebrow', type: 'string', group: 'intro', initialValue: 'The Signature Eight' }),
    defineField({ name: 'introHeadline', type: 'string', group: 'intro', initialValue: 'Crafted, not manufactured' }),
    defineField({ name: 'introBody', type: 'text', rows: 3, group: 'intro' }),

    // ── brand story ──
    defineField({ name: 'storyHeadline', type: 'string', group: 'brand', initialValue: 'We began with a simple frustration' }),
    defineField({ name: 'storyBody', type: 'array', of: [{ type: 'block' }], group: 'brand' }),
    defineField({ name: 'storyClosingLine', type: 'string', group: 'brand', initialValue: 'Luxury inspired by nature. Crafted with passion. Remembered through fragrance.' }),

    // ── cta ──
    defineField({ name: 'ctaHeadline', type: 'string', group: 'cta', initialValue: 'True luxury isn\'t loud.' }),
    defineField({ name: 'ctaBody', type: 'text', rows: 3, group: 'cta' }),

    // ── site-wide (replaces siteSettings) ──
    defineField({ name: 'brandName', type: 'string', group: 'meta', initialValue: 'NOOR-E-FLAMES' }),
    defineField({ name: 'email', type: 'string', group: 'meta' }),
    defineField({ name: 'phone', type: 'string', group: 'meta' }),
    defineField({ name: 'address', type: 'text', rows: 2, group: 'meta' }),
    defineField({ name: 'instagram', type: 'url', group: 'meta' }),
    defineField({ name: 'freeShippingAbove', type: 'number', group: 'meta', initialValue: 999 }),
  ],
  preview: { prepare: () => ({ title: 'Home Page Settings' }) },
})
