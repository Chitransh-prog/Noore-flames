import { createImageUrlBuilder } from '@sanity/image-url'
import { dataset, projectId } from './client'
import { getProductImageUrl } from '../commerce/mock-products'

const builder = createImageUrlBuilder({ projectId: projectId || '1cz4pos5', dataset: dataset || 'production' })

function createMockImageBuilder(targetUrl: string) {
  const mock: any = {
    width: () => mock,
    height: () => mock,
    fit: () => mock,
    auto: () => mock,
    format: () => mock,
    quality: () => mock,
    rect: () => mock,
    size: () => mock,
    url: () => targetUrl,
  }
  return mock
}

export function urlFor(source: any) {
  if (!source) return createMockImageBuilder('/IMG_1278.jpg')
  if (typeof source === 'string') return createMockImageBuilder(getProductImageUrl(source))
  if (source?.asset?._ref?.startsWith('img-')) {
    return createMockImageBuilder(getProductImageUrl(source.asset._ref))
  }
  try {
    return builder.image(source).auto('format').fit('max')
  } catch {
    return createMockImageBuilder('/IMG_1278.jpg')
  }
}
