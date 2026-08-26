import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('NOOR-E-FLAMES Atelier Studio')
    .items([
      // Storefront Group
      S.listItem()
        .title('Storefront & Catalog')
        .child(
          S.list()
            .title('Storefront Catalog')
            .items([
              S.documentTypeListItem('product').title('All Fragrance Products'),
              S.documentTypeListItem('collection').title('Product Collections'),
              S.documentTypeListItem('order').title('Customer Orders'),
            ])
        ),

      S.divider(),

      // Journal Group
      S.listItem()
        .title('Editorial & Journal')
        .child(
          S.list()
            .title('Editorial Content')
            .items([
              S.documentTypeListItem('journalPost').title('Journal Articles'),
            ])
        ),

      S.divider(),

      // Settings & Singletons Group
      S.listItem()
        .title('Page Content & Settings')
        .child(
          S.list()
            .title('Global Settings')
            .items([
              S.listItem()
                .title('Homepage CMS Content')
                .child(
                  S.document()
                    .schemaType('homePage')
                    .documentId('homePage')
                ),
              S.listItem()
                .title('Global Site Settings')
                .child(
                  S.document()
                    .schemaType('siteSettings')
                    .documentId('siteSettings')
                ),
            ])
        ),
    ])
