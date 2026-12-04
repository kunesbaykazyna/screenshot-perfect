import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/i18n';
import { HomePage } from '@/components/portfolio/home';
export const Route = createFileRoute('/')({ head:()=>pageHead(0),component:HomePage });
