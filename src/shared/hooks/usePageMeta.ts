import { useEffect } from 'react';
import { SITE } from '@/shared/constants/site';

interface PageMeta {
  title: string;
  description?: string;
}

/**
 * Gestiona el `<title>` y la meta description por página (SEO sin librerías
 * externas). Restaura los valores por defecto al desmontar.
 */
export function usePageMeta({ title, description }: PageMeta): void {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE.name}`;
    const previousTitle = document.title;
    document.title = fullTitle;

    let metaEl: HTMLMetaElement | null = null;
    let previousDescription: string | null = null;

    if (description) {
      metaEl = document.querySelector('meta[name="description"]');
      if (metaEl) {
        previousDescription = metaEl.getAttribute('content');
        metaEl.setAttribute('content', description);
      }
    }

    return () => {
      document.title = previousTitle;
      if (metaEl && previousDescription !== null) {
        metaEl.setAttribute('content', previousDescription);
      }
    };
  }, [title, description]);
}
