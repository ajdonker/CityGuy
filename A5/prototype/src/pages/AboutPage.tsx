import { MapPin, Trees, Sparkles, UsersRound, ShieldCheck } from "lucide-react";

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
          className="flex flex-col
        items-center py-5 text-center"
        >
          <div
            className="mb-4 flex size-24
          items-center justify-center
          rounded-3xl bg-primary text-white"
          >
            <MapPin size={48} />
          </div>

          <h2
            className="text-3xl font-bold
          text-primary"
          >
            City Guy
          </h2>

          <p className="mt-2 text-sm text-muted">
            Discover your city. Improve it together.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="font-bold">Our purpose</h3>

          <p
            className="text-sm leading-relaxed
          text-muted"
          >
            City Guy helps people discover public places that match their needs
            and encourages community participation in improving urban spaces.
          </p>
        </section>

        <section className="space-y-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="flex items-start
                gap-3 rounded-xl border
                border-border p-4"
              >
                <Icon size={25} className="shrink-0 text-primary" />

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

        <section
          className="space-y-3
        rounded-2xl bg-background p-4"
        >
          <div
            className="flex
          items-center gap-2 text-primary"
          >
            <ShieldCheck size={23} />

            <h3 className="font-semibold">Prototype information</h3>
          </div>

          <p
            className="text-sm leading-relaxed
          text-muted"
          >
            This application is a high-fidelity prototype developed for a Human-
            Computer Interaction course. Place information, AI recommendations,
            navigation and authority feedback are simulated. User contributions
            and chat history are stored locally on this device.
          </p>
        </section>

        <p
          className="text-center text-xs
        text-muted"
        >
          City Guy · Assignment 5
        </p>
      </div>
    </MobileLayout>
  );
}
