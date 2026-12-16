import { Link, useHref, useLinkClickHandler } from 'react-router-dom'
import { TopSectionView, type HeroActionItem, type HeroNavItem } from '../../../../components/TopSectionView'
import heroBackground from '../../../../../shared/assets/web-development-cover.png'
import logo from '../../../../../shared/assets/veteran-logo.svg'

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
      backgroundPosition="right center"
      className="bg-surface-section"
      overlayClassName="bg-[linear-gradient(119.32deg,#4f5a4a_35.09%,rgba(79,90,74,0.65)_105.37%)] lg:bg-[linear-gradient(119.32deg,#4f5a4a_35.09%,rgba(79,90,74,0)_105.37%)]"
      backgroundDecoration={(
        <img
          src={`${import.meta.env.BASE_URL}logo.svg`}
          alt=""
          className="pointer-events-none absolute right-[7%] top-[66px] hidden w-[min(32vw,411px)] opacity-40 mix-blend-overlay lg:block"
        />
      )}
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
