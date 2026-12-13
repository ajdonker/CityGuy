import { MapPin, Trees, Sparkles, UsersRound } from "lucide-react";

import MobileLayout from "../layouts/MobileLayout";
import Header from "../components/Header";

const features = [
  {
    icon: Trees,
    title: "Discover places",
    description: "Find public spaces that match your personal needs.",
  },
  {
    icon: Sparkles,
    title: "City Guy Assistant",
    description: "Describe your needs and receive place recommendations.",
  },
  {
    icon: UsersRound,
    title: "Community contributions",
    description: "Share reviews and report problems to improve public spaces.",
  },
];

export default function AboutPage() {
  return (
    <MobileLayout>
      <Header title="About City Guy" showBack showProfile={false} />

      <div className="space-y-6 p-5">
        <section
          className="border-b border-border py-4"
        >
          <div
            className="mb-3 text-primary"
          >
            <MapPin size={32} />
          </div>

          <h2
            className="text-2xl font-semibold text-text-main"
          >
            City Guy
          </h2>

          <p className="mt-2 text-sm text-muted">
            Discover your city. Improve it together.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="font-semibold">Our purpose</h3>

          <p
            className="text-sm leading-relaxed
          text-muted"
          >
            City Guy helps people discover public places that match their needs
            and encourages community participation in improving urban spaces.
          </p>
        </section>

        <section className="divide-y divide-border">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="flex items-start
                gap-3 py-4"
              >
                <Icon size={20} className="shrink-0 text-muted" />

                <div>
                  <h3 className="font-semibold">{feature.title}</h3>

                  <p
                    className="mt-1 text-sm
                  text-muted"
                  >
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </MobileLayout>
  );
}
