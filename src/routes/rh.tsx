import { createFileRoute } from '@tanstack/react-router';
import { JourneyLayout } from '@/components/journey';
export const Route = createFileRoute('/rh')({ component: () => <JourneyLayout journey="rh" /> });
