import { defineField, defineType } from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Homepage CMS Content',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTitle',
      title: '3D Hero Main Title',
      type: 'string',
      initialValue: 'WHERE FRAGRANCE MEETS FLAMES',
    }),
    defineField({
      name: 'heroSubtitle',
      title: '3D Hero Subtitle',
      type: 'string',
      initialValue: 'Artisanal Perfumes, Traditional Attars & Handcrafted Candles',
    }),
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
