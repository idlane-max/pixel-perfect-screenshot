import { createFileRoute } from '@tanstack/react-router';
import { JourneyPage } from '@/components/journey';
export const Route = createFileRoute('/technique/portfolio')({
  head: () => ({ meta: [{ title: 'Dilane ESSOH — Technique · Portfolio' }, { name: 'description', content: 'Compétences, projets et veille de Dilane ESSOH, étudiant en Bachelor 3 Cybersécurité & Réseaux à Paris Ynov Campus.' }, { property: 'og:title', content: 'Dilane ESSOH — Technique · Portfolio' }, { property: 'og:description', content: 'Compétences, projets et veille de Dilane ESSOH, étudiant en Bachelor 3 Cybersécurité & Réseaux à Paris Ynov Campus.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: () => <JourneyPage journey="technique" page="portfolio" />,
});
