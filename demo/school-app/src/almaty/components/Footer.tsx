import { EMAIL, FOOTER_LINKS, INSTAGRAM, PHONE, PHONE_HREF, SITE } from '../content'
import { tr } from '../lang'
import { Container, Logo, WaButton } from '../ui'

export function Footer() {
  return (
    <footer className="relative z-10 bg-white pt-16 pb-10">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[26rem] text-[15px] leading-relaxed text-body">
              {tr('Частные туры из Алматы с 2011 года. Ездим только своей группой на внедорожниках с опытным гидом-водителем, без сборных автобусов и спешки.', 'Private tours from Almaty since 2011. Only your group, in our own 4x4 SUVs with an experienced driver-guide — no shared buses, no rush.')}
            </p>
            <WaButton text={tr('Здравствуйте! Хочу подобрать тур из Алматы.', 'Hello! I would like to plan a tour from Almaty.')} className="mt-6">
              {tr('Написать в WhatsApp', 'Message us on WhatsApp')}
            </WaButton>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-[0.16em] text-mute uppercase">{tr('Контакты', 'Contacts')}</h2>
            <ul className="mt-4 space-y-3 text-[17px] font-bold text-ink">
              <li>
                <a href={PHONE_HREF} className="hover:text-link">
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-link">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-link">
                  Instagram @kazakhstan_travel
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label={tr('О компании', 'Company')}>
            <h2 className="text-sm font-bold tracking-[0.16em] text-mute uppercase">{tr('Компания', 'Company')}</h2>
            <ul className="mt-4 space-y-3 text-[17px] font-semibold text-ink">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={SITE + l.href} target="_blank" rel="noopener noreferrer" className="hover:text-link">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm text-mute">
          <p>{tr('2011–2026 © Kazakhstan Travel. Все права защищены.', '2011–2026 © Kazakhstan Travel. All rights reserved.')}</p>
          <p>{tr('Концепт редизайна almaty-travel.kz · DC Hack 0.1', 'almaty-travel.kz redesign concept · DC Hack 0.1')}</p>
        </div>
      </Container>
    </footer>
  )
}
