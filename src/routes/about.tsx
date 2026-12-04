import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/i18n';
import { AboutPage } from '@/components/portfolio/about';
export const Route = createFileRoute('/about')({ head:()=>pageHead(3),component:AboutPage });
