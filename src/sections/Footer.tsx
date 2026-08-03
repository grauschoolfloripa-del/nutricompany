import { Instagram, MessageCircle, MapPin } from "lucide-react";
import Logo from "../components/Logo";
import { site, categories, waLink } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  const cols = [categories.slice(0, 6), categories.slice(6, 12)];

  return (
    <footer className="section relative border-t border-edge bg-surface/30 pt-16">
      <div className="container-x">
        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-dim">
              Suplementos esportivos com procedência em {site.city} / {site.neighborhood}.
              Sua melhor performance começa aqui.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="glass flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-primary"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="glass flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {cols.map((col, i) => (
            <div key={i}>
              <h4 className="text-xs font-bold uppercase tracking-wider text-text">
                Categorias
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.map((c) => (
                  <li key={c.slug}>
                    <a
                      href="#categorias"
                      className="text-sm text-text-dim transition-colors hover:text-primary"
                    >
                      {c.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-text">
              Contato
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-text-dim">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {site.address}
              </li>
              <li>{site.hours}</li>
              <li>{site.whatsappLabel}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-edge py-7 text-center text-xs text-text-dim sm:flex-row sm:text-left">
          <p>
            © {year} {site.name} Nutrição Esportiva. Todos os direitos reservados.
          </p>
          <p className="max-w-xl">
            Suplementos alimentares não substituem uma alimentação equilibrada.
            Consulte um nutricionista ou médico. Imagens meramente ilustrativas.
          </p>
        </div>
      </div>
    </footer>
  );
}
