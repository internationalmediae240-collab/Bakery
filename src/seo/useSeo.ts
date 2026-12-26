import { useEffect } from 'react';
import { SITE, type SeoPage } from './pages';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo(page: SeoPage, jsonLd: object[], enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    document.title = page.title;
    upsertMeta('name', 'description', page.description);
    upsertMeta('name', 'keywords', page.keywords);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${SITE}${page.path}`;

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'The Cake Factory and Bakery');
    upsertMeta('property', 'og:title', page.title);
    upsertMeta('property', 'og:description', page.description);
    upsertMeta('property', 'og:url', `${SITE}${page.path}`);
    upsertMeta('property', 'og:image', 'https://thecakefactorybutwal.vercel.app/og-cake-shop-butwal.jpg');
    upsertMeta('property', 'og:image:alt', 'Chocolate cake slices from The Cake Factory and Bakery in Butwal');
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:type', 'image/jpeg');
    upsertMeta('name', 'twitter:title', page.title);
    upsertMeta('name', 'twitter:description', page.description);
    upsertMeta('name', 'twitter:image', 'https://thecakefactorybutwal.vercel.app/og-cake-shop-butwal.jpg');

    const scripts: HTMLScriptElement[] = [];
    for (const data of jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.seoDynamic = 'true';
      script.text = JSON.stringify(data);
      document.head.appendChild(script);
      scripts.push(script);
    }
    return () => scripts.forEach((s) => s.remove());
  }, [page, jsonLd, enabled]);
}
