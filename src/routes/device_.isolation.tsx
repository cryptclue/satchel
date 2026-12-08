import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/product-page';
import { productPages } from '@/lib/product-pages';

export const Route = createFileRoute('/device_/isolation')({
  component: Page,
  head: () => ({
    meta: [
      { title: `${productPages['isolation'].label} — agentry` },
      { name: 'description', content: productPages['isolation'].summary },
      { property: 'og:title', content: `${productPages['isolation'].label} — agentry` },
      { property: 'og:description', content: productPages['isolation'].summary },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

function Page() { return <ProductPage kind="isolation" />; }
