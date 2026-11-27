"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Building2, MapPin, FileCheck2, ZoomIn, X, Quote } from "lucide-react";

interface TestimonialDoc {
  id: string;
  condoName: string;
  author: string;
  role: string;
  location?: string;
  badge: string;
  highlight: string;
  fullQuote: string;
  documentThumb: string;
  documentFull: string[];
  date?: string;
}

const officialTestimonials: TestimonialDoc[] = [
  {
    id: "via-del-tritone",
    condoName: "Condomínio Edifício Via Del Tritone",
    author: "Isabel Ricci",
    role: "Síndica",
    location: "R. João Moura, 854 - Jardim América, São Paulo - SP",
    badge: "Carta Oficial de Agradecimento",
    date: "São Paulo - SP",
    highlight: "Equipe extremamente profissional, responsável e comprometida em todo o período da obra.",
    fullQuote:
      "Ficamos muito satisfeitos com a qualidade dos serviços prestados, desde o planejamento e execução até o cuidado e a organização demonstrados durante todo o período da obra. Destacamos também a atenção, disponibilidade e profissionalismo do Sr. João, o que contribuiu para que o trabalho transcorresse de maneira tranquila e eficiente. Recomendamos a Única Impermeabilização pela seriedade, competência e qualidade.",
    documentThumb: "/depoimentos/oficio-via-del-tritone.jpg",
    documentFull: ["/depoimentos/oficio-via-del-tritone.jpg"],
  },
  {
    id: "edificio-marcia",
    condoName: "Condomínio Edifício Márcia",
    author: "Willian Lima",
    role: "Síndico",
    location: "São Paulo - SP",
    badge: "Ofício de Reconhecimento",
    date: "Gestão 2026",
    highlight: "Conduta impecável, unindo excelência técnica a uma postura ética e solícita.",
    fullQuote:
      "Vimos manifestar o nosso profundo contentamento com os serviços prestados em nosso condomínio pela equipe de impermeabilização e pisos especiais, sob a liderança do Sr. João Batista dos Santos. A conduta da equipe foi impecável, atendendo prontamente às necessidades do condomínio, nos mantendo atualizados diariamente e prezando pela qualidade e pelo respeito aos prazos e normas.",
    documentThumb: "/depoimentos/oficio-edificio-marcia-1.jpg",
    documentFull: [
      "/depoimentos/oficio-edificio-marcia-1.jpg",
      "/depoimentos/oficio-edificio-marcia-2.jpg",
    ],
  },
];

export function Testimonials() {
  const [activeModal, setActiveModal] = useState<TestimonialDoc | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const openDoc = (doc: TestimonialDoc, initialIndex = 0) => {
    setActiveModal(doc);
    setActiveImageIndex(initialIndex);
  };

  const closeModal = () => {
    setActiveModal(null);
    setActiveImageIndex(0);
  };

  return (
    <section className="py-24 bg-stone/40 relative overflow-hidden" id="depoimentos">
      <div className="container-custom relative z-10">
        {/* Header da seção */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red/10 border border-red/20 mb-4"
          >
            <FileCheck2 className="w-4 h-4 text-red" />
            <span className="text-[12px] tracking-[0.14em] uppercase text-red font-semibold">
              Reconhecimento Comprovado
            </span>
          </motion.div>

          <motion.h2
            className="font-heading font-black text-3xl md:text-5xl uppercase tracking-tighter text-ink"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            O Que Nossos Clientes Dizem
          </motion.h2>

          <motion.p
            className="text-stone-600 mt-4 text-base md:text-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Ofícios oficiais de reconhecimento e agradecimento emitidos por síndicos e gestores prediais que confiaram suas obras à nossa engenharia.
          </motion.p>
        </div>

        {/* Grid de Depoimentos Oficiais */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {officialTestimonials.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="bg-paper rounded-2xl border border-line p-6 md:p-8 flex flex-col justify-between shadow-soft hover:shadow-medium transition-shadow duration-300 relative group"
            >
              <div>
                {/* Topo do Card: Badge + 5 Estrelas */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-line">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider bg-red/10 text-red px-3 py-1 rounded-full">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    {doc.badge}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Destaque / Citação */}
                <div className="relative mb-6">
                  <Quote className="w-8 h-8 text-red/15 absolute -top-2 -left-2 -z-0" />
                  <p className="text-[17px] font-bold text-ink leading-snug relative z-10 mb-3 italic">
                    &ldquo;{doc.highlight}&rdquo;
                  </p>
                  <p className="text-[14px] text-stone-600 leading-relaxed">
                    {doc.fullQuote}
                  </p>
                </div>
              </div>

              {/* Rodapé do Card: Autor + Botão Ver Documento */}
              <div className="pt-6 border-t border-line mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-heading font-black text-ink text-[16px]">
                    {doc.author}
                  </h4>
                  <div className="flex items-center gap-1.5 text-[13px] text-red font-medium mt-0.5">
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{doc.role} &middot; {doc.condoName}</span>
                  </div>
                  {doc.location && (
                    <div className="flex items-center gap-1.5 text-[12px] text-stone-500 mt-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-stone-400" />
                      <span>{doc.location}</span>
                    </div>
                  )}
                </div>

                {/* Thumbnail clicável para abrir documento oficial */}
                <button
                  type="button"
                  onClick={() => openDoc(doc)}
                  className="inline-flex items-center gap-2 self-start sm:self-center px-4 py-2.5 rounded-lg bg-stone-100 hover:bg-red hover:text-white text-ink text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-sm shrink-0 group/btn"
                >
                  <ZoomIn className="w-4 h-4 text-red group-hover/btn:text-white transition-colors" />
                  <span>Ver ofício original</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal / Lightbox para exibir o documento oficial em alta resolução */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-paper rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-paper/20"
            >
              {/* Topo do Modal */}
              <div className="px-6 py-4 bg-ink text-paper flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-black text-lg md:text-xl">
                    {activeModal.condoName}
                  </h3>
                  <p className="text-xs text-paper/70">
                    {activeModal.badge} &middot; {activeModal.author} ({activeModal.role})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="p-2 rounded-full hover:bg-paper/20 text-paper transition-colors"
                  aria-label="Fechar visualização"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Seletor de páginas caso tenha mais de uma imagem */}
              {activeModal.documentFull.length > 1 && (
                <div className="flex items-center gap-2 px-6 py-2.5 bg-stone-100 border-b border-line text-xs font-semibold">
                  <span className="text-stone-500 mr-2">Página do Ofício:</span>
                  {activeModal.documentFull.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`px-3 py-1 rounded transition-colors ${
                        activeImageIndex === idx
                          ? "bg-red text-white"
                          : "bg-white text-ink border border-line hover:bg-stone-200"
                      }`}
                    >
                      Página {idx + 1}
                    </button>
                  ))}
                </div>
              )}

              {/* Imagem do documento com scroll se necessário */}
              <div className="p-4 overflow-y-auto flex-1 flex justify-center bg-stone-100">
                <img
                  src={activeModal.documentFull[activeImageIndex]}
                  alt={`${activeModal.condoName} - Documento Oficial`}
                  className="max-w-full h-auto rounded-lg shadow-md border border-stone-200 object-contain"
                />
              </div>

              {/* Rodapé do Modal */}
              <div className="px-6 py-3 bg-paper border-t border-line flex items-center justify-between text-xs text-stone-500">
                <span>Documento oficial fornecido pelo cliente</span>
                <button
                  type="button"
                  onClick={closeModal}
                  className="text-red font-semibold hover:underline"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
