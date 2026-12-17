import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { navigation, site } from "@/content/site";
import { Brand } from "./brand";

const socialLinks = [
  { label: "Instagram", href: site.socialLinks.instagram, Icon: Instagram },
  { label: "YouTube", href: site.socialLinks.youtube, Icon: Youtube },
  { label: "LinkedIn", href: site.socialLinks.linkedin, Icon: Linkedin },
];

const footerNavigation = [
  ...navigation,
  { label: "Ambientes de Inovação", href: "/#ambientes-de-inovacao" },
];

export function Footer() {
  return (
    <footer className="site-footer" id="institucional">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand footer />
            <p>Conheça as iniciativas e os espaços que conectam o Maranhão à inovação.</p>
            <nav className="footer-social" aria-label="Redes sociais">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} do Inova Maranhão (abre em nova aba)`} title={label}>
                  <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-navigation"><h2>Explore o Inova</h2><nav aria-label="Navegação do rodapé">{footerNavigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</nav></div>
        </div>
        <div className="footer-institutional"><Image src={site.institutionalLogo} width={3629} height={703} alt="Governo do Maranhão — SECTI, Secretaria da Ciência, Tecnologia e Inovação" className="footer-institutional-logo" /></div>
      </div>
    </footer>
  );
}
