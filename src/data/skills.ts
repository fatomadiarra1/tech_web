import { LifeBuoy, Server, Network, RadioTower, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react'

export interface SkillCategory { title: string; icon: LucideIcon; items: string[] }

export const skills: SkillCategory[] = [
  { title: 'Support IT', icon: LifeBuoy, items: ['Assistance aux utilisateurs', 'Diagnostic informatique', 'Gestion des incidents', 'GLPI', 'Maintenance préventive et corrective'] },
  { title: 'Systèmes', icon: Server, items: ['Windows 10/11', 'Windows Server', 'Linux', 'Red Hat Enterprise Linux', 'Active Directory', 'Comptes et droits d’accès'] },
  { title: 'Réseaux', icon: Network, items: ['TCP/IP', 'DNS', 'DHCP', 'VLAN', 'Configuration des switches', 'Cisco Packet Tracer'] },
  { title: 'Télécommunications', icon: RadioTower, items: ['Télécommunications IP', 'VoIP', 'Asterisk', 'Architecture des communications IP'] },
  { title: 'Cybersécurité', icon: ShieldCheck, items: ['Sécurité des postes', 'Sécurité des réseaux', 'Antivirus', 'Pare-feu', 'Détection d’intrusions', 'Sauvegarde et restauration'] },
  { title: 'Outils complémentaires', icon: Wrench, items: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'Joomla', 'Photoshop', 'Premiere Pro', 'Word, Excel, PowerPoint, Access, Publisher'] },
]
