import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/i18n';
import { ContactPage } from '@/components/portfolio/contact';
export const Route = createFileRoute('/contact')({ head:()=>pageHead(4),component:ContactPage });
