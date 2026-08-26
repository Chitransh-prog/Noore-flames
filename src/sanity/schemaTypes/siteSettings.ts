import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Global Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Brand Name',
      type: 'string',
      initialValue: 'NOOR-E-FLAMES',
    }),
    defineField({
      name: 'siteTagline',
      title: 'Brand Tagline',
      type: 'string',
      initialValue: 'Where Fragrance Meets Flames',
    }),
    defineField({
      name: 'announcementBar',
      title: 'Top Announcement Text',
      type: 'string',
      initialValue: 'Free express shipping across India on orders above ₹999',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Support Email',
      type: 'string',
      initialValue: 'Nooreflames@gmail.com',
    }),
    defineField({
      name: 'contactPhone',
      title: 'WhatsApp / Support Phone',
      type: 'string',
      initialValue: '+919876543210',
    }),
    defineField({
      name: 'studioAddress',
      title: 'Atelier Address',
      type: 'string',
      initialValue: 'Najafgarh, New Delhi 110043, India',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site Global Settings' }),
  },
})
