export interface Experience { role: string; org: string; place: string; period: string; missions: string[] }
export const experiences: Experience[] = [
  {
    role: 'Prestataire – Service d’identification des cartes SIM', org: 'TELECEL-MALI', place: 'Bamako', period: 'Août 2025 – Présent',
    missions: ['Vérification des informations des clients', 'Contrôle de conformité des dossiers', 'Saisie et traitement des informations', 'Respect de la confidentialité', 'Protection des données clients', 'Accueil et accompagnement des clients'],
  },
  {
    role: 'Stage – Service d’identification des cartes SIM', org: 'TELECEL-MALI', place: 'Bamako', period: 'Mars 2025 – Juillet 2025',
    missions: ['Vérification des informations clients', 'Contrôle des dossiers', 'Application des procédures internes', 'Respect de la confidentialité'],
  },
]

export interface Credential { title: string; org: string; period: string; kind: 'formation' | 'certification'; current?: boolean }
export const formations: Credential[] = [
  { title: 'Master 1 – Maintenance des Réseaux et Télécommunications', org: 'CEFIB, Bamako', period: 'En cours', kind: 'formation', current: true },
  { title: 'Licence – Maintenance des Réseaux et Télécommunications', org: 'CEFIB', period: '2024', kind: 'formation' },
  { title: 'DUT – Maintenance des Réseaux et Télécommunications', org: 'CEFIB', period: '2023', kind: 'formation' },
]
export const certifications: Credential[] = [
  { title: 'Certification en cybersécurité JNC – niveaux débutant et avancé', org: 'AMRTP', period: '2024 – 2025', kind: 'certification' },
  { title: 'Certification en Génie Informatique', org: 'Expert Lab Technologie', period: '2023', kind: 'certification' },
]
