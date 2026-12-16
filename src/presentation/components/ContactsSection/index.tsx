import { Link } from 'react-router-dom'

interface ContactsSectionProps {
  className?: string
  contentClassName?: string
  compact?: boolean
}

export function ContactsSection({ className, contentClassName, compact = false }: ContactsSectionProps = {}) {
  const currentYear = new Date().getFullYear()
  const containerClass = compact
    ? 'relative max-w-screen-2xl py-10 before:absolute before:left-6 before:right-6 before:top-0 before:border-t-2 before:border-highlight lg:min-h-[381px] lg:px-10 lg:pb-6 lg:pt-[60px] lg:before:left-10 lg:before:right-10'
    : 'max-w-6xl py-10 lg:px-12 lg:py-14'
  const contactLabelClass = compact ? 'text-[15px] font-medium leading-[25px]' : 'body-text'
  const contactLinkClass = compact
    ? 'mt-1 block text-xl font-semibold leading-6 text-white transition hover:text-highlight'
    : 'mt-2 block text-lg font-semibold text-highlight'
  const contactLabelSpacing = compact ? 'mt-4' : 'mt-6'
  const companyColumnClass = compact
    ? 'space-y-7 text-[15px] font-medium leading-[25px] lg:-mt-[47px] lg:pr-8'
    : 'space-y-4 body-text'

  return (
    <footer id="contacts" className={`${compact ? '' : 'border-t border-highlight/20 '}bg-surface-base ${className ?? ''}`.trim()}>
      <div className={`mx-auto px-6 ${containerClass} ${contentClassName ?? ''}`.trim()}>
        <h2 className={compact ? 'text-2xl font-bold leading-8 lg:text-[30px] lg:leading-10' : 'heading-section text-2xl lg:text-3xl'}>
          Контакты
        </h2>
        <div className={compact ? 'mt-[22px] grid gap-8 md:grid-cols-3 lg:grid-cols-[25.4%_34%_1fr] lg:gap-0' : 'mt-8 grid gap-10 md:grid-cols-3'}>
          <div>
            <p className={contactLabelClass}>Телефон</p>
            <a
              href="tel:+79198993508"
              className={compact ? contactLinkClass : `${contactLinkClass} transition hover:text-highlight/80`}
            >
              8-919-899-35-08
            </a>
            <p className={`${contactLabelSpacing} ${contactLabelClass}`}>E-mail</p>
            <a href="mailto:ceo@gk-veteran.ru" className={contactLinkClass}>
              ceo@gk-veteran.ru
            </a>
            <p className={`${contactLabelSpacing} ${contactLabelClass}`}>Юридический адрес</p>
            <p className={compact ? 'mt-1 max-w-[264px] font-semibold leading-6 text-white' : 'mt-2 text-lg font-semibold text-white'}>
              344045, г. Ростов-на-Дону, ул. Миронова, 2Д
            </p>
          </div>

          <div className={companyColumnClass}>
            <div>
              <p className="font-semibold text-white">ООО «Ветеран. Информационные системы»</p>
              <p>ИНН / КПП 6163073630 / 616301001</p>
              <p>ОГРН: 1056163019131</p>
            </div>

            <div>
              <p className="font-semibold text-white">ООО «Ветеран. Цифровые решения»</p>
              <p>ИНН / КПП 6166134673 / 616601001</p>
              <p>ОГРН: 1266100011022</p>
            </div>
          </div>
          <div className={companyColumnClass}>
            <div>
              <p className="font-semibold text-white">ООО «Ветеран. Системный инжиниринг»</p>
              <p>ИНН/КПП: 6166133197 / 616601001</p>
              <p>ОГРН: 1256100017843</p>
            </div>

            <div>
              <p>
                <Link
                  to="/companies/bps"
                  className="font-semibold text-white transition hover:text-highlight hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
                >
                  ООО «Ветеран. БПС»
                </Link>
              </p>
              <p>ИНН/КПП: 6166134867 / 616601001</p>
              <p>ОГРН: 1266100013475</p>
            </div>
          </div>
        </div>

        <div className={`flex items-center justify-between gap-6 text-xs text-white/40 ${compact ? 'mt-6 flex-wrap' : 'mt-10'}`}>
          <p>
            © {currentYear} ГК «Ветеран». Все права защищены.
          </p>

          <p>
            Политика конфиденциальности
          </p>

          <p>
            Сайт не является публичной офертой
            <br />
            и носит информационный характер
          </p>
        </div>
      </div>
    </footer>
  )
}
