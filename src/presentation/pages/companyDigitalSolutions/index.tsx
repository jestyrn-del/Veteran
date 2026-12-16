import { ContactsSection } from '../../components/ContactsSection'
import { useScrollToHash } from '../../hooks/useScrollToHash'
import { AboutSection } from './components/AboutSection'
import { ConclusionSection } from './components/ConclusionSection'
import { TopSection } from './components/TopSection'
import './assets/inter.css'

export function CompanyDigitalSolutionsPage() {
  useScrollToHash()

  return (
    <main lang="ru" className="min-h-screen bg-surface-section font-inter text-white">
      <TopSection />
      <AboutSection />
      <ConclusionSection />
      <ContactsSection compact />
    </main>
  )
}
