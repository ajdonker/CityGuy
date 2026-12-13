import { MapPin, Trees, Sparkles, UsersRound } from "lucide-react";

import MobileLayout from "../layouts/MobileLayout";
import Header from "../components/Header";

const features = [
  {
    icon: Trees,
    title: "Discover places",
    description:
      "Search for public spaces, select your preferences and explore places that match your needs. View available facilities, reviews and walking directions.",
  },
  {
    icon: Sparkles,
    title: "City Guy Assistant",
    description:
      "Describe what you are looking for in your own words and receive personalised place recommendations.",
  },
  {
    icon: UsersRound,
    title: "Community contributions",
    description:
      "Share your experiences through reviews and photos, or report problems in public spaces. View your contributions and report updates in your profile.",
  },
];

export default function AboutPage() {
  return (
    <MobileLayout>
      <Header title="About City Guy" showBack showProfile={false} />

      {/* Brand introduction */}
      <section
        aria-labelledby="about-city-guy-title"
        className="bg-primary px-5 py-6 text-white"
      >
        <div className="flex items-center gap-3">
          <div
            className="flex size-12 shrink-0 items-center
            justify-center rounded-lg border
            border-white/25 bg-white/10"
          >
            <MapPin size={26} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <h2
              id="about-city-guy-title"
              className="text-2xl font-semibold"
            >
              City Guy
            </h2>

            <p className="mt-1 text-sm leading-relaxed text-white/90">
              Discover your city. Improve it together.
            </p>
          </div>
        </div>
      </section>

      <div className="page-content">

        {/* Our purpose */}
        <section
          aria-labelledby="about-purpose-title"
          className="content-section"
        >
          <img
            src="/images/riverside-garden.jpg"
            alt="Benches beside a path in a public garden"
            decoding="async"
            width={1200}
            height={900}
            className="aspect-video w-full rounded-lg
            object-cover object-[center_65%]"
          />

          <h3
            id="about-purpose-title"
            className="section-heading"
          >
            Our purpose
          </h3>

          <p className="text-sm leading-relaxed text-muted">
            City Guy is designed to make urban spaces more
            accessible, inclusive and enjoyable for everyone.
            It helps people discover public places that match
            their individual needs and preferences.
          </p>

          <p className="text-sm leading-relaxed text-muted">
            By encouraging community participation, City Guy
            aims to help people make informed decisions about
            where to go and contribute to improving the spaces
            they share.
          </p>
        </section>

        {/* How to use */}
        <section
          aria-labelledby="about-usage-title"
          className="section-divider space-y-4"
        >
          <h3
            id="about-usage-title"
            className="section-heading"
          >
            How to use City Guy
          </h3>

          <p className="text-sm leading-relaxed text-muted">
            Explore your surroundings and contribute to your
            community through three main features.
          </p>

          <div className="space-y-5">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-start gap-3"
              >
                <div
                  className="flex size-10 shrink-0 items-center
                  justify-center rounded-lg
                  bg-primary-soft text-primary"
                >
                  <Icon size={20} aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <h4 className="text-sm font-semibold text-text-main">
                    {title}
                  </h4>

                  <p className="text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy and data */}
        <section
          aria-labelledby="about-privacy-title"
          className="section-divider space-y-3"
        >
          <h3
            id="about-privacy-title"
            className="section-heading"
          >
            Privacy &amp; data
          </h3>

          <p className="text-sm leading-relaxed text-muted">
            This prototype stores your reviews, reports,
            uploaded photos and conversation history locally
            in your browser.
          </p>

          <p className="text-sm leading-relaxed text-muted">
            Contributions are not shared with other users or
            submitted to local authorities. You can clear
            locally stored prototype data using the reset
            option in your profile.
          </p>
        </section>

        {/* Project information */}
        <section
          aria-labelledby="about-project-title"
          className="section-divider space-y-3"
        >
          <h3
            id="about-project-title"
            className="section-heading"
          >
            About this project
          </h3>

          <p className="text-sm leading-relaxed text-muted">
            City Guy is a high-fidelity prototype developed
            as part of a Human-Computer Interaction project
            at the University of Bologna.
          </p>

          <p className="text-sm leading-relaxed text-muted">
            The project explores how user-centred design
            and community participation can improve the
            experience of discovering and using public spaces.
          </p>
        </section>

      </div>
    </MobileLayout>
  );
}