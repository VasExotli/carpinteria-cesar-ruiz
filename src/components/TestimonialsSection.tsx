import { ArrowUpRight, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";
import { clientConfig } from "../data/clientConfig";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function TestimonialsSection() {
  const { reviewsSummary, testimonials } = clientConfig;
  const featured = testimonials.find((t) => t.featured) ?? testimonials[0];
  const secondary = testimonials.filter((t) => t !== featured);

  return (
    <section
      id="resenas"
      className="border-b py-16 sm:py-20 lg:py-24"
      style={{ borderColor: "var(--border-hairline)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span
              className="font-mono-tech block text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent-on-surface)" }}
            >
              {reviewsSummary.index} / Opiniones reales
            </span>
            <h2
              className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--ink)" }}
            >
              {reviewsSummary.sectionTitle}
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "var(--ink-muted)" }}
            >
              {reviewsSummary.sectionSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Hidden by default unless real verified rating data is configured */}
            {reviewsSummary.showRatingBadge && reviewsSummary.ratingValue && (
              <div
                className="flex items-center gap-2 border px-4 py-2.5"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--surface-elevated)",
                  borderRadius: "var(--radius-btn)",
                }}
              >
                <Star
                  className="h-4 w-4 fill-amber-500 text-amber-500"
                  aria-hidden="true"
                />
                <span
                  className="font-mono-tech text-sm font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {reviewsSummary.ratingValue} / 5 ({reviewsSummary.reviewCount} reseñas)
                </span>
              </div>
            )}

            <a
              href={reviewsSummary.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-75"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--surface-elevated)",
                color: "var(--ink)",
                borderRadius: "var(--radius-btn)",
              }}
            >
              <span>Ver ficha en Google Maps</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Asymmetric Testimonial Layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {featured && (
            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="flex flex-col justify-between border p-8 sm:p-10 lg:col-span-7"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--surface-elevated)",
                borderRadius: "var(--radius-card)",
              }}
            >
              <div>
                <Quote
                  className="h-7 w-7"
                  style={{ color: "var(--accent-on-surface)" }}
                  aria-hidden="true"
                />
                <p
                  className="font-display mt-6 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl"
                  style={{ color: "var(--ink)" }}
                >
                  &ldquo;{featured.quote}&rdquo;
                </p>
              </div>

              <footer
                className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t pt-4"
                style={{ borderColor: "var(--border-hairline)" }}
              >
                <span
                  className="text-sm font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {featured.authorLabel}
                </span>
                <span
                  className="font-mono-tech text-xs"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {featured.context}
                </span>
              </footer>
            </motion.blockquote>
          )}

          <div className="grid grid-cols-1 gap-6 lg:col-span-5">
            {secondary.map((item, idx) => (
              <motion.blockquote
                key={item.quote}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: (idx + 1) * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="flex flex-col justify-between border p-6 sm:p-7"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--surface-elevated)",
                  borderRadius: "var(--radius-card)",
                }}
              >
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "var(--ink)" }}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer
                  className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                  style={{ borderColor: "var(--border-hairline)" }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    {item.authorLabel}
                  </span>
                  <span
                    className="font-mono-tech text-xs"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {item.context}
                  </span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
