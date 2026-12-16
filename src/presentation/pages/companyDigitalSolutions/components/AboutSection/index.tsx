const description = 'Направление веб-разработки и брендинга компании ООО «Ветеран. Цифровые решения» сосредоточено на создании сайтов под ключ и разработке фирменного стиля, которые обеспечивают узнаваемость, доверие и результативность для бизнеса. Мы предлагаем комплексные решения, охватывающие весь цикл проекта — от исследования, проектирования структуры и айдентики до дизайна, вёрстки, программирования и запуска с последующей поддержкой. Наша цель — дать клиентам целостный образ и работающий цифровой инструмент: единый язык бренда и сайта, удобство для пользователей и основу для устойчивого роста в конкурентной среде.'

const directions = [
  {
    id: 'web-development',
    title: 'Разработка дизайна приложений\nи создание сайтов на коде и Tilda',
    description: `Мы разрабатываем дизайн приложений и создаём сайты — как на коде, так и на Tilda, — ориентируясь на актуальные задачи бизнеса: лендинги, корпоративные сайты, интернет-магазины и промостраницы. Проекты выполняются с учётом реальных требований рынка и включают работу
с современными инструментами: Figma, дизайн-системами и UI-китами, вёрсткой и адаптивной вёрсткой, JavaScript
и анимацией, а на Tilda — Zero Block, готовыми блоками
и интеграцией с CRM и аналитикой. Решения адаптированы под разные задачи и бюджеты: от быстрого запуска на Tilda до полностью кастомной разработки с индивидуальным дизайном.`,
    background: 'bg-[linear-gradient(165.45deg,rgba(200,201,199,0.1)_4.64%,rgba(99,99,98,0.1)_88.14%)]',
  },
  {
    id: 'brand-identity',
    title: 'Разработка фирменного стиля с поддержкой разных платформ коммуникации',
    description: `Разрабатываем фирменный стиль как единую систему, которая одинаково уверенно работает на всех платформах коммуникации: в цифре и в печати, в соцсетях
и в документах, на вывеске и на упаковке. Гибкие форматы сотрудничества позволяют взять ровно тот объём, который нужен сейчас, и дополнять его по мере роста.
Мы учитываем технические требования каждого носителя — от пропорций логотипа и цветовых профилей
до читаемости на малых форматах — и сопровождаем клиента на всех этапах: концепция, дизайн, подготовка файлов, гайдлайн и поддержка при внедрении.`,
  },
  {
    id: 'marketplace-design',
    title: 'Разработка дизайна\nдля маркетплейсов',
    description: 'Мы сотрудничаем с продавцами и брендами, представленными на ведущих маркетплейсах, чтобы их товары получали качественное оформление, соответствующее требованиям площадок. Наши услуги включают инфографику для карточек, дизайн магазина, рекламные баннеры и менторскую поддержку по оформлению — всё это помогает адаптировать товар к реальным условиям выдачи и модерации. Кроме того, мы работаем над долгосрочным сопровождением: обновляем макеты под акции и сезонность, помогаем с расширением ассортимента и держим оформление в актуальном состоянии.',
  },
]

export function AboutSection() {
  return (
    <section id="about-company" aria-labelledby="about-company-heading" className="isolate bg-surface-base">
      <div className="relative mx-auto max-w-screen-2xl px-6 py-10 lg:py-[60px] lg:pl-[42px] lg:pr-[41px]">
        <header className="mb-12 lg:mb-0 lg:min-h-[256px]">
          <h2 id="about-company-heading" className="text-2xl font-bold leading-8 text-[#f9f9f9] lg:text-[30px] lg:leading-10">
            О компании
          </h2>
          <p className="mt-[18px] max-w-[490px] text-sm leading-5 lg:text-xs lg:leading-[15px]">{description}</p>
        </header>

        <section id="directions" aria-labelledby="directions-heading">
          <h2 id="directions-heading" className="mb-[23px] text-2xl font-bold leading-8 text-[#f9f9f9] lg:text-[30px] lg:leading-10">
            Основные направления работы
          </h2>
          <div className="grid gap-[21px] md:grid-cols-2 lg:grid-cols-3">
            {directions.map((direction) => (
              <article
                key={direction.id}
                className={`flex min-w-0 flex-col rounded-[10px] border-r border-t border-highlight px-[15px] py-5 lg:min-h-[385px] xl:[&:first-child>p]:w-[calc(100%+5px)] ${direction.background ?? 'bg-[linear-gradient(140.35deg,rgba(200,201,199,0.1)_7.68%,rgba(99,99,98,0.1)_91.3%)]'}`}
              >
                <h3 className="break-words text-xl font-semibold leading-6 text-[#f9f9f9] xl:whitespace-pre-line xl:[text-box-edge:cap_alphabetic] xl:[text-box-trim:trim-both]">
                  {direction.title}
                </h3>
                <p className="mt-[15px] text-sm leading-5 lg:text-xs lg:leading-[15px] xl:whitespace-pre-line">
                  {direction.description}
                </p>
              </article>
            ))}
          </div>
        </section>
        <img
          src={`${import.meta.env.BASE_URL}logo.svg`}
          alt=""
          className="pointer-events-none absolute right-[7.4%] top-[66px] hidden w-[32.1%] max-w-[411px] mix-blend-overlay opacity-40 lg:block"
        />
      </div>
    </section>
  )
}
