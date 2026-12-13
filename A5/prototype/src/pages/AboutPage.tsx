import { ChevronRight, MapPin, Trees, Sparkles, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";
import Header from "../components/Header";

const features = [
  {
    icon: Trees,
    title: "Discover places",
    description: "Find public spaces that match your personal needs.",
    path: "/find",
    iconStyle: "bg-success-soft text-success",
  },
  {
    icon: Sparkles,
    title: "City Guy Assistant",
    description: "Describe your needs and receive place recommendations.",
    path: "/ai",
    iconStyle: "bg-primary-soft text-primary",
  },
  {
    icon: UsersRound,
    title: "Community contributions",
    description: "Share reviews and report problems to improve public spaces.",
    path: "/contribute",
    iconStyle: "bg-warning-soft text-warning",
  },
];

export default function AboutPage() {
  return (
    <MobileLayout>
      <Header title="About City Guy" showBack showProfile={false} />

      <section
        aria-labelledby="about-city-guy-title"
        className="border-b border-primary-hover bg-primary px-5 py-7 text-white"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/10">
            <MapPin size={26} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <h2 id="about-city-guy-title" className="text-2xl font-semibold">
              City Guy
            </h2>

            <p className="mt-1 text-sm leading-relaxed text-white/90">
              Discover your city. Improve it together.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-purpose-title" className="space-y-5 px-5 py-6">
        <img
          src="/images/riverside-garden.jpg"
          alt="Benches beside a path in a public garden"
          decoding="async"
          width={1200}
          height={900}
          className="aspect-video w-full rounded-lg object-cover object-[center_65%]"
        />

        <div className="space-y-2">
          <h3 id="about-purpose-title" className="text-base font-semibold">Our purpose</h3>

          <p className="text-sm leading-relaxed text-muted">
            City Guy helps people discover public places that match their needs
            and encourages community participation in improving urban spaces.
          </p>
        </div>
      </section>

      <section aria-label="Explore City Guy" className="border-t border-border bg-background px-5 py-1">
        <div className="divide-y divide-border">
          {features.map(({ icon: Icon, title, description, path, iconStyle }) => (
            <Link
              key={path}
              to={path}
              className="group flex min-h-22 items-center gap-3 py-4 transition-colors hover:bg-surface"
            >
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${iconStyle}`}>
                <Icon size={20} aria-hidden="true" />
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="break-words text-sm font-semibold group-hover:text-primary">{title}</h3>

                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {description}
                </p>
              </div>

              <ChevronRight size={18} className="shrink-0 text-muted group-hover:text-primary" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </MobileLayout>
  );
}
