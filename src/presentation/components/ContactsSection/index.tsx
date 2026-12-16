interface ContactsSectionProps {
  className?: string
  contentClassName?: string
}

export function ContactsSection({ className, contentClassName }: ContactsSectionProps = {}) {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contacts" className={`border-t border-highlight/20 bg-surface-base ${className ?? ''}`.trim()}>
      <div className={`mx-auto max-w-6xl px-6 py-10 lg:px-12 lg:py-14 ${contentClassName ?? ''}`.trim()}>
        <h2 className="heading-section text-2xl lg:text-3xl">Контакты</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          <div>
            <p className="body-text">Телефон</p>
            <a
              href="tel:+79198993508"
              className="mt-2 block text-lg font-semibold text-highlight transition hover:text-highlight/80"
            >
              8-919-899-35-08
            </a>
            <p className="mt-6 body-text">E-mail</p>
            <a href="mailto:ceo@gk-veteran.ru" className="mt-2 block text-lg font-semibold text-highlight">
              ceo@gk-veteran.ru
            </a>
            <p className="mt-6 body-text">Юридический адрес</p>
            <p className="mt-2 text-lg font-semibold text-white">
              344045, г. Ростов-на-Дону, ул. Миронова, 2Д
            </p>
          </div>

          <div className="space-y-4 body-text">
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
          <div className="space-y-4 body-text">
            <div>
              <p className="font-semibold text-white">ООО «Ветеран. Системный инжиниринг»</p>
              <p>ИНН/КПП: 6166133197 / 616601001</p>
              <p>ОГРН: 1256100017843</p>
            </div>

            <div>
              <p className="font-semibold text-white">ООО «Ветеран. БПС»</p>
              <p>ИНН/КПП: 6166134867 / 616601001</p>
              <p>ОГРН: 1266100013475</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between gap-6 text-xs text-white/40">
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