import { IconFacebook, IconInstagram, IconLinkedin } from './Icons';

export function Contacts() {
  return (
    <section className="contacts" id="contacts" aria-labelledby="contacts-title">
      <div className="container">
        <h2 className="contacts__title" id="contacts-title">
          Контакти
        </h2>

        <div className="contacts__details">
          <a className="contacts__email" href="mailto:yumbox.lutsk@gmail.com">
            yumbox.lutsk@gmail.com
          </a>
          <a className="contacts__phone" href="tel:+380938239293">
            +380 93 823 92 93
          </a>
        </div>

        <div className="contacts__socials" aria-label="Соціальні мережі Yumbox">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Yumbox у LinkedIn"
          >
            <IconLinkedin size={22} />
          </a>
          <a
            href="https://www.instagram.com/yumbox.lutsk/"
            target="_blank"
            rel="noreferrer"
            aria-label="Yumbox в Instagram"
          >
            <IconInstagram size={22} />
          </a>
          <a
            href="https://www.facebook.com/yumbox.lutsk"
            target="_blank"
            rel="noreferrer"
            aria-label="Yumbox у Facebook"
          >
            <IconFacebook size={22} />
          </a>
        </div>
      </div>
    </section>
  );
}
