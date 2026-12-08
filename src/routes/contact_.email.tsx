import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/product-page';
import { productPages } from '@/lib/product-pages';

export const Route = createFileRoute('/contact_/email')({
  component: Page,
  head: () => ({
    meta: [
      { title: `${productPages['email'].label} — agentry` },
      { name: 'description', content: productPages['email'].summary },
      { property: 'og:title', content: `${productPages['email'].label} — agentry` },
      { property: 'og:description', content: productPages['email'].summary },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
});

function Page() { return <ProductPage kind="email" />; }
