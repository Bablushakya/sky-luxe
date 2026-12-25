import { useEffect } from 'react'
import { BRAND } from '../../config/brand'

function setMetaTag(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function removeCanonical() {
  const el = document.querySelector('link[rel="canonical"]')
  if (el) el.remove()
}

function setPageSchema(schema) {
  const existing = document.querySelector('script[data-seo-schema="page"]')
  if (!schema) {
    if (existing) existing.remove()
    return
  }
  const el = existing || document.createElement('script')
  el.setAttribute('type', 'application/ld+json')
  el.setAttribute('data-seo-schema', 'page')
  el.textContent = JSON.stringify(schema)
  if (!existing) document.head.appendChild(el)
}

export default function Seo({
  title,
  description,
  path = '/',
  keywords,
  noIndex = false,
  schema = null,
  image = 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80&auto=format&fit=crop',
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${BRAND.name}`
      : `${BRAND.name} — ${BRAND.tagline} | UAE`
    const metaDesc =
      description ||
      `${BRAND.name} — Travel agency in the UAE offering visa assistance, flight bookings, hotel reservations, and custom holiday packages.`
    const canonicalUrl = `${BRAND.website}${path === '/' ? '/' : path}`
    const keywordList = keywords || BRAND.defaultKeywords.join(', ')

    document.title = fullTitle
    setMetaTag('meta[name="description"]', 'name', 'description', metaDesc)
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywordList)
    setMetaTag('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow')
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', metaDesc)
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', BRAND.name)
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', image)
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', metaDesc)
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', image)
    if (noIndex) {
      removeCanonical()
      setPageSchema(null)
    } else {
      setCanonical(canonicalUrl)
      setPageSchema(schema)
    }

    return () => {
      setPageSchema(null)
    }
  }, [title, description, path, keywords, noIndex, schema, image])

  return null
}
