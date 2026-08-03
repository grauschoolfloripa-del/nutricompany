import { MapPin, Clock, Phone, Instagram, MessageCircle, LinkIcon } from "lucide-react";
import { motion } from "framer-motion";
import { site, waLink } from "../data/site";
import { fadeUp, viewportOnce } from "../lib/motion";
import SectionHeading from "../components/SectionHeading";

const info = [
  { icon: MapPin, label: "Endereço", value: site.address },
  { icon: Clock, label: "Horário", value: site.hours },
  { icon: Phone, label: "Telefone / WhatsApp", value: site.whatsappLabel },
];

export default function Location() {
  return (
    <section id="contato" className="section relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Onde nos encontrar"
          title={
            <>
              Venha treinar com a gente na{" "}
              <span className="text-primary">Trindade</span>
            </>
          }
          subtitle="Passe na loja para retirar na hora ou chame no WhatsApp para entrega em Florianópolis."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Mapa */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="glass overflow-hidden rounded-3xl"
          >
            <iframe
              title="Mapa da Nutri Company — Trindade, Florianópolis"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full grayscale-[0.3] contrast-125 lg:h-full lg:min-h-[420px]"
            />
          </motion.div>

          {/* Info + ações */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col gap-4"
          >
            {info.map((row) => (
              <div
                key={row.label}
                className="glass flex items-center gap-4 rounded-card p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-primary ring-1 ring-edge">
                  <row.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wider text-text-dim">
                    {row.label}
                  </div>
                  <div className="font-semibold text-text">{row.value}</div>
                </div>
              </div>
            ))}

            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <a
                href={waLink("Olá! Gostaria de fazer um pedido / tirar uma dúvida.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
              <a
                href={site.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost sm:col-span-2"
              >
                <LinkIcon className="h-4 w-4" />
                Todos os links
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
