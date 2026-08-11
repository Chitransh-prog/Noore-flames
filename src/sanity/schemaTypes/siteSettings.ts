import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'brandName', type: 'string', initialValue: 'NOOR-E-FLAMES' }),
    defineField({ name: 'tagline', type: 'string', initialValue: 'Where Fragrance Meets Flames' }),
    defineField({ name: 'heroHeadline', type: 'string' }),
    defineField({ name: 'heroSub', type: 'text', rows: 2 }),
    defineField({ name: 'aboutBody', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'address', type: 'text', rows: 3 }),
    defineField({ name: 'instagram', type: 'url' }),
    defineField({ name: 'freeShippingAbove', type: 'number', initialValue: 999 }),
  ],
})
