import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function CompanyBpsPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Ветеран. БПС — ГК «Ветеран»'
    window.scrollTo({ top: 0, behavior: 'auto' })

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <main lang="ru" aria-label="Ветеран. БПС" className="min-h-screen bg-surface-section font-inter text-[#f9f9f9]">
      <div className="mx-auto max-w-screen-2xl px-6 pb-12 pt-[clamp(4.5rem,13.2vw,10.625rem)] sm:px-[10.85%]">
        <h1 className="text-[clamp(1.25rem,2.4vw,1.875rem)] font-bold leading-[clamp(1.625rem,3.125vw,2.5rem)]">
          В РАЗРАБОТКЕ
        </h1>
        <p className="mt-1.5 max-w-[260px] text-[15px] leading-[25px]">
          Над данной страницей ведутся технические работы
        </p>
        <Link
          to="/#top"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#f9f9f9] px-[30px] text-[15px] font-medium leading-[18px] text-surface-base transition hover:bg-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-surface-section"
        >
          на главную
        </Link>
      </div>
    </main>
  )
}
