import { Download } from 'lucide-react'
import { profile } from '../data/profile'
import { useCvAvailable } from '../hooks/useCvAvailable'

export function CvButton({ className = 'btn-ghost' }: { className?: string }) {
  const ok = useCvAvailable()
  if (!ok) {
    return (
      <span className={`btn ${className}`} aria-disabled="true" title="Le CV sera disponible prochainement">
        <Download size={16} aria-hidden /> CV bientôt disponible
      </span>
    )
  }
  return (
    <a className={`btn ${className}`} href={profile.cv} download="CV-Fatoma-Diarra.pdf">
      <Download size={16} aria-hidden /> Télécharger mon CV
    </a>
  )
}
