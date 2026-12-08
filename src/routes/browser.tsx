import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/product-page';
import { productPages } from '@/lib/product-pages';

export const Route = createFileRoute('/browser')({
  component: Page,
  head: () => ({
    meta: [
      { title: `${productPages['browser'].label} — agentry` },
      { name: 'description', content: productPages['browser'].summary },
      { property: 'og:title', content: `${productPages['browser'].label} — agentry` },
      { property: 'og:description', content: productPages['browser'].summary },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

function Page() { return <ProductPage kind="browser" />; }
