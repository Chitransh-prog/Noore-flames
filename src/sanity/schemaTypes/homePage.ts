import { defineField, defineType } from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Homepage CMS Content',
  type: 'document',
  fields: [
    // ── 3D Hero Main Content ──────────────────────────────
    defineField({
      name: 'heroEyebrow',
      title: 'Hero Eyebrow Tag',
      type: 'string',
      initialValue: 'NOOR-E-FLAMES SHOWROOM',
    }),
    defineField({
      name: 'heroTitle',
      title: '3D Hero Main Title',
      type: 'string',
      initialValue: 'Where Fragrance Meets Flames',
      description: 'Wrap italicized text in <em>tag</em> e.g. "Where Fragrance Meets <em>Flames</em>"',
    }),
    defineField({
      name: 'heroLede',
      title: '3D Hero Lede / Description',
      type: 'text',
      rows: 3,
      initialValue:
        'Discover hand-poured soy candles, pure concentrated attars, and bespoke eau de parfums crafted with rare botanicals and timeless Indian artistry.',
    }),
    defineField({
      name: 'heroCtaText',
      title: 'Hero Button Text',
      type: 'string',
      initialValue: 'Explore Atelier Collections',
    }),
    defineField({
      name: 'heroCtaLink',
      title: 'Hero Button Link',
      type: 'string',
      initialValue: '#shop',
      description: 'Use #shop to scroll down or /shop to navigate to shop page',
    }),

    // ── Hero Product Card 1 ───────────────────────────────
    defineField({
      name: 'heroCard1',
      title: 'Hero Glass Card 1 (Top)',
      type: 'object',
      fields: [
        defineField({ name: 'subtitle', title: 'Subtitle', type: 'string', initialValue: 'Artisanal Attars' }),
        defineField({ name: 'title', title: 'Title', type: 'string', initialValue: 'Oud Royale & Kashmiri Rose' }),
        defineField({ name: 'image', title: 'Card Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'link', title: 'Destination Link', type: 'string', initialValue: '/product/mukhallat-e-noor' }),
      ],
    }),

    // ── Hero Product Card 2 ───────────────────────────────
    defineField({
      name: 'heroCard2',
      title: 'Hero Glass Card 2 (Bottom)',
      type: 'object',
      fields: [
        defineField({ name: 'subtitle', title: 'Subtitle', type: 'string', initialValue: 'Luxury Candles' }),
        defineField({ name: 'title', title: 'Title', type: 'string', initialValue: 'Amber & Saffron Flame' }),
        defineField({ name: 'image', title: 'Card Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'link', title: 'Destination Link', type: 'string', initialValue: '/product/cutting-chai-candle' }),
      ],
    }),

    // ── Hero Telemetry Badges ─────────────────────────────
    defineField({
      name: 'heroBadge1',
      title: 'Hero Badge 1',
      type: 'string',
      initialValue: 'Pure Concentrates 100% Organic',
    }),
    defineField({
      name: 'heroBadge2',
      title: 'Hero Badge 2',
      type: 'string',
      initialValue: 'Hand-Poured New Delhi Atelier',
    }),

    // ── Secondary Introduction Section ───────────────────
    defineField({
      name: 'introEyebrow',
      title: 'Introduction Section Eyebrow',
      type: 'string',
      initialValue: 'THE ART OF ATMOSPHERE',
    }),
    defineField({
      name: 'introHeadline',
      title: 'Introduction Section Headline',
      type: 'string',
      initialValue: 'Luxury should feel natural.',
    }),
    defineField({
      name: 'introBody',
      title: 'Introduction Section Body Text',
      type: 'text',
      rows: 4,
      initialValue:
        'NOOR-E-FLAMES is an artisanal fragrance house founded on a simple philosophy: fragrance should not merely be worn, it should create an atmosphere and evoke cherished memories.',
    }),
    defineField({
      name: 'announcementText',
      title: 'Top Announcement Bar Message',
      type: 'string',
      initialValue: 'Complimentary shipping across India on orders above ₹999',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Homepage Content Settings' }),
  },
})
