import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/product-page';
import { productPages } from '@/lib/product-pages';

export const Route = createFileRoute('/device_/computer')({
  component: Page,
  head: () => ({
    meta: [
      { title: `${productPages['computer'].label} — agentry` },
      { name: 'description', content: productPages['computer'].summary },
      { property: 'og:title', content: `${productPages['computer'].label} — agentry` },
      { property: 'og:description', content: productPages['computer'].summary },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

function Page() { return <ProductPage kind="computer" />; }
