import { Star } from "lucide-react";

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {testimonials.map((testimonial) => (
        <div key={testimonial.id} className="rounded-2xl bg-(--color-bg-secondary) p-6">
          <div className="flex gap-0.5 text-(--color-accent)">
            {Array.from({ length: testimonial.rating }, (_, i) => (
              <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-(--color-text)/85">
            “{testimonial.quote}”
          </p>
          <p className="mt-4 font-body text-sm font-medium text-(--color-text)">
            {testimonial.name}
          </p>
        </div>
      ))}
    </div>
  );
}
