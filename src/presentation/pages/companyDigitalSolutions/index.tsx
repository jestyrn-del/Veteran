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
      <ContactsSection
        className="!border-t-0"
        contentClassName="relative !max-w-screen-2xl before:absolute before:left-6 before:right-6 before:top-0 before:border-t-2 before:border-highlight lg:!px-10 lg:!py-[60px] lg:before:left-10 lg:before:right-10 [&_.body-text]:font-inter [&_.heading-section]:font-inter [&_.heading-section]:font-bold [&_.heading-section]:normal-case [&>div:last-child]:flex-wrap"
      />
    </main>
  )
}
