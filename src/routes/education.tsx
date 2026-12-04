import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/i18n';
import { EducationPage } from '@/components/portfolio/education';
export const Route = createFileRoute('/education')({ head:()=>pageHead(1),component:EducationPage });
