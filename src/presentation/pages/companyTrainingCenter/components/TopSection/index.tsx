import { useCallback } from 'react'
import type { MouseEvent } from 'react'
import { Link } from "react-router-dom";
import { TopSectionView, type HeroActionItem, type HeroNavItem } from '../../../../components/TopSectionView'
import heroBackground from './assets/image.png'
import logo from './assets/logo.svg'

export function TopSection() {
  const scrollToAnchor = useCallback(
    (anchorId: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      const target = document.getElementById(anchorId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.location.hash = anchorId
      }
    },
    []
  )

  const navItems: HeroNavItem[] = [
    { label: 'О компании', href: '#about-company', onClick: scrollToAnchor('about-company') },
    { label: 'Доп. услуги', href: '#extras', onClick: scrollToAnchor('extras') },
    { label: 'Заключение', href: '#conclusion', onClick: scrollToAnchor('conclusion') },
    { label: 'Контакты', href: '#contacts', onClick: scrollToAnchor('contacts') },
  ]

  const actions: HeroActionItem[] = [
    { label: 'Подробнее', href: '#about-company', onClick: scrollToAnchor('about-company'), variant: 'primary' },
  ]

  return (
    <div id="top">
      <TopSectionView
        title={(
          <>
            ООО «Ветеран.
            Учебный центр»
          </>
        )}
        description={(
          <>
            ООО «Ветеран» предоставляет комплексную помощь ветеранам<br/> и гражданам, пострадавшим в ходе специальной военной операции, включая социальную и юридическую поддержку, защиту прав, представление интересов, психологическую помощь и содействие профессиональной интеграции. Мы стремимся обеспечить их адаптацию, благополучие и полноценное участие<br/> в жизни общества.
          </>
        )}
      backgroundImage={heroBackground}
      showBackButton
      backHref="/#group"
      backLabel="< назад"
      navItems={navItems}
      actions={actions}
        logo={
          <Link
            to="/"
            aria-label="Перейти на главную страницу"
            className={`flex h-[46px] w-[160px] items-center
              justify-center cursor-pointer`}
          >
            <img
              src={logo}
              alt="Ветеран. Группа компаний"
              className="h-full w-auto"
            />
          </Link>
        }
      />
    </div>
  )
}
