import { createFileRoute } from '@tanstack/react-router';
import { JourneyPage } from '@/components/journey';
export const Route = createFileRoute('/rh/')({
  head: () => ({ meta: [{ title: 'Dilane ESSOH — Recrutement · Accueil' }, { name: 'description', content: 'Parcours et alternance de Dilane ESSOH, étudiant en Bachelor 3 Cybersécurité & Réseaux à Paris Ynov Campus.' }, { property: 'og:title', content: 'Dilane ESSOH — Recrutement · Accueil' }, { property: 'og:description', content: 'Parcours et alternance de Dilane ESSOH, étudiant en Bachelor 3 Cybersécurité & Réseaux à Paris Ynov Campus.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: () => <JourneyPage journey="rh" page="accueil" />,
});
