import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/product-page';
import { productPages } from '@/lib/product-pages';

export const Route = createFileRoute('/contact_/phone-number')({
  component: Page,
  head: () => ({
    meta: [
      { title: `${productPages['phone-number'].label} — agentry` },
      { name: 'description', content: productPages['phone-number'].summary },
      { property: 'og:title', content: `${productPages['phone-number'].label} — agentry` },
      { property: 'og:description', content: productPages['phone-number'].summary },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

function Page() { return <ProductPage kind="phone-number" />; }
