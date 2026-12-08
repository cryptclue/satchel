import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/product-page';
import { productPages } from '@/lib/product-pages';

export const Route = createFileRoute('/device_/mobile')({
  component: Page,
  head: () => ({
    meta: [
      { title: `${productPages['mobile'].label} — agentry` },
      { name: 'description', content: productPages['mobile'].summary },
      { property: 'og:title', content: `${productPages['mobile'].label} — agentry` },
      { property: 'og:description', content: productPages['mobile'].summary },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

function Page() { return <ProductPage kind="mobile" />; }
