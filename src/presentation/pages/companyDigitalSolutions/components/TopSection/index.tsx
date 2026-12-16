import { Link, useHref, useLinkClickHandler } from 'react-router-dom'
import { TopSectionView, type HeroActionItem, type HeroNavItem } from '../../../../components/TopSectionView'
import logo from '../../../../../shared/assets/veteran-logo.svg'
import heroBackground from './assets/hero-background.svg'

const actions: HeroActionItem[] = [{ label: 'подробнее', href: '#about-company' }]

export function TopSection() {
  const homeHref = useHref('/')
  const handleHomeClick = useLinkClickHandler('/')

  const navItems: HeroNavItem[] = [
    { label: 'Главная', href: homeHref, onClick: handleHomeClick },
    { label: 'О нас', href: '#about-company' },
    { label: 'Направления компании', href: '#directions' },
    { label: 'Контакты', href: '#contacts' },
  ]

  return (
    <TopSectionView
      compact
      title={(
        <>
          ООО «Ветеран.<br />
          Цифровые решения»
        </>
      )}
      description="Предлагаем комплексные услуги в области веб-разработки и брендинга: создание сайтов под ключ, разработку фирменного стиля, проектирование пользовательских сценариев и подготовку бренд-гайдлайнов. Мы обеспечиваем визуальную целостность, техническую надёжность и масштабируемость решений, помогая бизнесу выстраивать коммуникацию с аудиторией."
      backgroundImage={heroBackground}
      backgroundPosition="var(--hero-background-position, 65% center)"
      className="bg-surface-section lg:[--hero-background-position:center_max(-10px,100%)]"
      overlayClassName="bg-[linear-gradient(135.27deg,#4f5a4a_35.09%,rgba(79,90,74,0.65)_105.37%)] lg:bg-[linear-gradient(135.27deg,#4f5a4a_35.09%,rgba(79,90,74,0)_105.37%)]"
      showBackButton
      backHref="/#group"
      backLabel="назад"
      navItems={navItems}
      actions={actions}
      logo={(
        <Link to="/" aria-label="Перейти на главную страницу" className="flex h-[43px] w-[160px] items-center">
          <img src={logo} alt="Ветеран. Группа компаний" className="h-full w-auto" />
        </Link>
      )}
    />
  )
}
