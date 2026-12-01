import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Heart, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/clinicData';

export interface GalleryPhoto {
  id: string;
  src: string;
  tag: string;
  title: string;
  caption: string;
  alt: string;
  span: string;
}

const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: 'familia-saude',
    src: './fotos/familia-saude.jpg',
    tag: 'Todas as gerações',
    title: 'Saúde que acompanha a sua família',
    caption: 'Do check-up preventivo dos avós ao cuidado com filhos e netos, em um só lugar.',
    alt: 'Família brasileira feliz e saudável reunida em ambiente claro e acolhedor',
    span: 'lg:col-span-7',
  },
  {
    id: 'familia-consulta',
    src: './fotos/familia-consulta.jpg',
    tag: 'Clínica Médica',
    title: 'Atendimento próximo e humano',
    caption: 'Consultas acolhedoras para mães, pais e crianças, sem pressa e com escuta ativa.',
    alt: 'Médico atendendo com carinho uma mãe brasileira e seu filho pequeno em consultório iluminado',
    span: 'lg:col-span-5',
  },
  {
    id: 'cardiologia-cuidado',
    src: './fotos/cardiologia-cuidado.jpg',
    tag: 'Cardiologia & Prevenção',
    title: 'Cuidado especializado com o coração',
    caption: 'Consultas cardiológicas, ECG, MAPA 24h e Holter 24h para tranquilidade em cada fase da vida.',
    alt: 'Cardiologista em consulta preventiva acolhedora com paciente sorridente em consultório moderno',
    span: 'lg:col-span-5',
  },
  {
    id: 'ultrassonografia-familia',
    src: './fotos/ultrassonografia-familia.jpg',
    tag: 'Ultrassonografia',
    title: 'Precisão nos momentos mais importantes',
    caption: 'Exames de imagem em ambiente moderno, tranquilo e preparado para receber toda a família.',
    alt: 'Casal brasileiro acompanhando exame de ultrassonografia em clínica moderna e iluminada',
    span: 'lg:col-span-7',
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function FamilyGallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const activeIndex = activePhoto
    ? GALLERY_PHOTOS.findIndex((p) => p.id === activePhoto.id)
    : -1;

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
      if (e.key === 'ArrowRight' && activeIndex >= 0) {
        const next = GALLERY_PHOTOS[(activeIndex + 1) % GALLERY_PHOTOS.length];
        if (next) setActivePhoto(next);
      }
      if (e.key === 'ArrowLeft' && activeIndex >= 0) {
        const prev =
          GALLERY_PHOTOS[(activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length];
        if (prev) setActivePhoto(prev);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activePhoto, activeIndex]);

  return (
    <section
      id="familia"
      className="border-b border-sky-border/80 bg-surface px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.22em] text-royal uppercase">
              <Heart className="h-3.5 w-3.5 text-pulse" aria-hidden="true" />
              Cuidado com toda a família
            </span>
            <h2 className="mt-2 font-display text-3xl leading-tight font-bold text-navy sm:text-5xl">
              Saúde de verdade se constrói em cada fase da vida.
            </h2>
            <p className="mt-3 text-base text-slate-muted">
              Da prevenção infantil e acompanhamento gestacional ao cuidado cardiológico de
              pais e avós — nossa clínica em Xerém acolhe toda a sua família.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Olá! Gostaria de agendar um check-up familiar na HL Serviços Médicos.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-sky-border bg-sky-soft px-5 py-3 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-royal hover:bg-royal hover:text-white md:self-end"
          >
            Agendar check-up familiar
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Grid Editorial Assimétrico de Fotos */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: EASE }}
              className={`group overflow-hidden rounded-3xl border border-sky-border/90 bg-pearl shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${photo.span}`}
            >
              <button
                type="button"
                onClick={() => setActivePhoto(photo)}
                aria-label={`Ampliar foto: ${photo.title}`}
                className="relative block w-full overflow-hidden text-left"
              >
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <motion.img
                    initial={prefersReducedMotion ? false : { scale: 1.07 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.16 }}
                    transition={{ duration: 1.0, ease: EASE }}
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-navy-deep/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-85"
                />

                <span className="absolute top-4 left-4 rounded-full bg-surface/92 px-3.5 py-1 text-[11px] font-bold tracking-wide text-navy shadow-xs backdrop-blur-sm">
                  {photo.tag}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 flex h-9 w-9 scale-90 items-center justify-center rounded-full bg-surface/92 text-navy opacity-0 shadow-xs backdrop-blur-sm transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-sky-100/90 sm:text-sm">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox para ampliar fotos */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Visualização ampliada: ${activePhoto.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/92 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Fechar foto"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (activeIndex < 0) return;
                const prev =
                  GALLERY_PHOTOS[
                    (activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                  ];
                if (prev) setActivePhoto(prev);
              }}
              aria-label="Foto anterior"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (activeIndex < 0) return;
                const next = GALLERY_PHOTOS[(activeIndex + 1) % GALLERY_PHOTOS.length];
                if (next) setActivePhoto(next);
              }}
              aria-label="Próxima foto"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] max-w-4xl flex-col items-center text-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[74vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <p className="mt-4 font-display text-xl font-bold text-white">
                {activePhoto.title}
              </p>
              <p className="mt-1 max-w-xl text-sm text-sky-100/85">{activePhoto.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
