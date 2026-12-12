export interface Project {
  slug: string
  title: string
  short: string
  tech: string[]
  objectives: string[]
  /** Schéma de principe : chaîne de composants (indicatif, pas une capture) */
  architecture: string[]
  work: string[]
  /** Renseignez ici vos vraies captures : ['/images/projets/ad-1.png'] */
  screenshots: string[]
  outcomes: string[]
  /** Renseigner uniquement si le dépôt existe réellement */
  repoUrl?: string
}

export const projects: Project[] = [
  {
    slug: 'active-directory-apache',
    title: 'Serveurs Web & Active Directory',
    short: 'Conception d’un environnement Active Directory sous Windows Server et déploiement d’un serveur Web Apache.',
    tech: ['Windows Server', 'Active Directory', 'Apache'],
    objectives: ['Centraliser la gestion des utilisateurs et des ressources avec Active Directory', 'Mettre à disposition un serveur Web Apache'],
    architecture: ['Clients', 'Windows Server (AD)', 'Serveur Web Apache'],
    work: ['Conception de l’environnement Active Directory sous Windows Server', 'Déploiement d’un serveur Web Apache'],
    screenshots: [],
    outcomes: ['Compétences consolidées en administration Windows Server et en services Web.'],
  },
  {
    slug: 'infrastructure-voip-asterisk',
    title: 'Infrastructure VoIP',
    short: 'Mise en place d’une infrastructure de téléphonie IP basée sur Asterisk.',
    // Ajustez cette liste selon les éléments réellement utilisés (ex. Linux).
    tech: ['Asterisk', 'VoIP', 'Réseaux IP'],
    objectives: ['Mettre en place un service de téléphonie IP', 'Comprendre l’architecture d’une communication sur IP'],
    architecture: ['Postes / softphones', 'Réseau IP', 'Serveur Asterisk'],
    work: ['Mise en place d’une infrastructure de téléphonie IP basée sur Asterisk'],
    screenshots: [],
    outcomes: ['Compréhension pratique de la VoIP et de l’architecture des communications IP.'],
  },
  {
    slug: 'segmentation-reseau-vlan',
    title: 'Segmentation réseau',
    short: 'Conception et segmentation d’un réseau local d’entreprise avec VLAN et serveur DHCP dédié.',
    tech: ['VLAN', 'DHCP', 'TCP/IP', 'Équipements réseau'],
    objectives: ['Séparer les flux du réseau local en VLAN', 'Attribuer automatiquement les adresses via un serveur DHCP dédié'],
    architecture: ['Postes', 'Switch (VLAN)', 'Serveur DHCP'],
    work: ['Conception et segmentation d’un réseau local d’entreprise en VLAN', 'Mise en place d’un serveur DHCP dédié'],
    screenshots: [],
    outcomes: ['Maîtrise des principes de segmentation et d’adressage d’un réseau local.'],
  },
  {
    slug: 'pfsense-snort',
    title: 'Pare-feu pfSense & IDS',
    short: 'Configuration du filtrage réseau sous pfSense et expérimentation d’un système de détection d’intrusions avec Snort.',
    tech: ['pfSense', 'Snort', 'Firewall', 'IDS'],
    objectives: ['Filtrer le trafic réseau avec un pare-feu', 'Expérimenter la détection d’intrusions'],
    architecture: ['Réseau interne', 'pfSense (filtrage)', 'Snort (IDS)'],
    work: ['Configuration du filtrage réseau sous pfSense', 'Expérimentation d’un système de détection d’intrusions avec Snort'],
    screenshots: [],
    outcomes: ['Bases solides en filtrage réseau et en détection d’intrusions.'],
  },
]
