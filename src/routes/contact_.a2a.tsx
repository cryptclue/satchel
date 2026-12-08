import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/product-page';
import { productPages } from '@/lib/product-pages';

export const Route = createFileRoute('/contact_/a2a')({
  component: Page,
  head: () => ({
    meta: [
      { title: `${productPages['a2a'].label} — agentry` },
      { name: 'description', content: productPages['a2a'].summary },
      { property: 'og:title', content: `${productPages['a2a'].label} — agentry` },
      { property: 'og:description', content: productPages['a2a'].summary },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

function Page() { return <ProductPage kind="a2a" />; }
