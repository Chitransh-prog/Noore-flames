import { defineField, defineType } from 'sanity'

export const heroSlide = defineType({
  name: 'heroSlide',
  title: 'Hero Slide',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'desktop', title: 'Desktop Image' },
    { name: 'mobile', title: 'Mobile Image' },
    { name: 'style', title: 'Style' },
  ],
  fields: [
    // ── content ──────────────────────────────────────────
    defineField({
      name: 'eyebrow', type: 'string', group: 'content',
      description: 'Small caps line above the headline',
    }),
    defineField({
      name: 'headline', type: 'string', group: 'content',
      description: 'Wrap ONE word in *asterisks* to italicise — "Where fragrance meets *Flames*"',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'tagline', type: 'text', rows: 2, group: 'content' }),
    defineField({ name: 'ctaText', type: 'string', initialValue: 'Shop Now', group: 'content' }),
    defineField({
      name: 'ctaLink', type: 'string', group: 'content',
      description: 'e.g. /product/noor-oud-royale',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'secondaryLinkText', type: 'string', group: 'content' }),
    defineField({ name: 'secondaryLink', type: 'string', group: 'content' }),

    // ── desktop image ────────────────────────────────────
    defineField({
      name: 'backgroundImage',
      title: 'Desktop Background (landscape, 2400px+)',
      type: 'image',
      options: { hotspot: true },
      group: 'desktop',
      validation: (r) => r.required(),
    }),

    // ── mobile image (optional but recommended) ──────────
    defineField({
      name: 'mobileImage',
      title: 'Mobile Background (portrait, 1200px+ — optional)',
      type: 'image',
      options: { hotspot: true },
      group: 'mobile',
      description: 'Use a portrait crop of the same shoot. If left empty, the desktop image is used and cropped to the hotspot.',
    }),

    // ── style ────────────────────────────────────────────
    defineField({
      name: 'overlayOpacity', title: 'Dark Overlay 0–80', type: 'number',
      group: 'style', initialValue: 35,
      validation: (r) => r.min(0).max(80),
    }),
    defineField({
      name: 'textPosition', title: 'Text Position (desktop)', type: 'string',
      group: 'style',
      options: { list: ['left', 'center', 'right'], layout: 'radio' },
      initialValue: 'left',
    }),
    defineField({
      name: 'mobileTextPosition', title: 'Text Position (mobile)', type: 'string',
      group: 'style',
      options: { list: ['top', 'center', 'bottom'], layout: 'radio' },
      initialValue: 'bottom',
      description: 'On phones the image is usually the star — putting text at top or bottom keeps the subject visible.',
    }),
    defineField({ name: 'order', type: 'number', initialValue: 0, group: 'style' }),
  ],
  preview: {
    select: { title: 'headline', subtitle: 'ctaText', media: 'backgroundImage' },
  },
})
