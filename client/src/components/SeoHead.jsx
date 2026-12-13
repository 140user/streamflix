import { useEffect } from 'react';

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Composant SEO léger sans dépendance externe :
 * Met à jour dynamiquement <title>, <meta name="description">, robots, canonical,
 * les balises Open Graph / Twitter Card et injecte les données structurées JSON-LD (Schema.org).
 */
export default function SeoHead({
  title,
  description,
  canonicalPath = '/',
  image = '/og-banner.svg',
  type = 'website',
  noindex = false,
  jsonLd = null
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | StreamFlix`
      : 'StreamFlix — Films & Séries en Streaming HD';
    const desc =
      description ||
      'Regardez vos films et séries en streaming HD sur StreamFlix : Action, Science-Fiction, Thriller, Drame, Horreur, Comédie et Documentaire sur web et mobile.';
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${canonicalPath}`;
    const resolvedImage = image.startsWith('http') ? image : `${origin}${image}`;

    document.title = fullTitle;

    setMetaTag('name', 'description', desc);
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', desc);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', resolvedImage);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', desc);
    setMetaTag('name', 'twitter:image', resolvedImage);

    let canonicalTag = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonicalUrl);

    let ldScript = document.getElementById('streamflix-page-jsonld');
    if (jsonLd) {
      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.id = 'streamflix-page-jsonld';
        ldScript.type = 'application/ld+json';
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = JSON.stringify(jsonLd);
    } else if (ldScript) {
      ldScript.remove();
    }
  }, [title, description, canonicalPath, image, type, noindex, jsonLd]);

  return null;
}
