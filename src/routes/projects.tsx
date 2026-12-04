import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/i18n';
import { ProjectsPage } from '@/components/portfolio/projects';
export const Route = createFileRoute('/projects')({ head:()=>pageHead(2),component:ProjectsPage });
