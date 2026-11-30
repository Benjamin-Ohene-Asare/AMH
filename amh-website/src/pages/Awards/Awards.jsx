
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Trophy,
  Medal,
  ShieldCheck,
} from "lucide-react";

import ScrollReveal from "../../components/ScrollReveal";
import awardImage from "../../assets/award new.png";

import "./Awards.css";

const achievements = [
  {
    id: 1,
    year: "2018",
    category: "Regional Awards 2018",
    title:
      "Best performing hospital in District Health Information Management System (DHIMS)",
    description: "",
    icon: Trophy,
    label: "Hospital Recognition",
    type: "placeholder",
  },
  {
    id: 2,
    year: "State Honour",
    category: "Health Service Category",
    title: "Grand Medal",
    description:
      "We are proud to announce that our Medical Director, Dr. Fareeda Adusei Wilson was conferred with the State Honour of the Grand Medal Award by the President of the Republic of Ghana in recognition of her outstanding contributions to healthcare delivery and dedicated service to humanity delivery particularly in maternal and child health.",
    icon: Medal,
    label: "Individual Honour",
    image: awardImage,
    type: "image",
  },
  {
    id: 3,
    year: "2026",
    category: "Regional Peer Review Exercise",
    title: "1st Place, Western Region",
    description:
      "Ahmadiyya Muslim Hospital, Daboase, emerged as the overall first-place facility in the 2026 Regional Peer Review Exercise in the Western Region, demonstrating our commitment to quality, accountability, and excellence in healthcare delivery.",
    icon: ShieldCheck,
    label: "Hospital Achievement",
    type: "placeholder",
  },
];

const Awards = () => {
  return (
    <main className="amh-awards-page">

      {/* PAGE HERO */}
      <section className="amh-awards-hero">
        <div className="amh-awards-hero-overlay" />

        <div className="amh-awards-hero-content">
          <ScrollReveal direction="up">
            <Link to="/" className="amh-awards-back-link">
              <ArrowLeft size={16} />
              Back to Home
            </Link>

            <span className="amh-awards-hero-label">
              OUR RECOGNITION
            </span>

            <h1>
              Awards & <span>Achievements</span>
            </h1>

            <p>
              Celebrating the recognition, milestones, and achievements
              that reflect our commitment to quality healthcare and
              service to humanity.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="amh-awards-intro">
        <div className="amh-awards-page-container">
          <ScrollReveal direction="up">
            <div className="amh-awards-intro-content">
              <div className="amh-awards-intro-icon">
                <Award size={28} />
              </div>

              <div>
                <h2>Recognising Our Commitment to Excellence</h2>
                <p>
                  Every recognition represents our dedication to
                  delivering quality healthcare, maintaining professional
                  standards, and making a positive difference in the
                  communities we serve.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="amh-awards-list-section">
        <div className="amh-awards-page-container">

          <div className="amh-awards-list-heading">
            <ScrollReveal direction="up">
              <span>OUR MILESTONES</span>
              <h2>Our Awards and Recognitions</h2>
            </ScrollReveal>
          </div>

          <div className="amh-awards-list">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;

              return (
                <ScrollReveal
                  key={achievement.id}
                  direction="up"
                  delay={index * 0.12}
                >
                  <article
                    className={`amh-awards-entry ${
                      achievement.type === "image"
                        ? "has-image"
                        : "text-only"
                    }`}
                  >

                    {/* AWARD VISUAL */}
                    <div
                      className={`amh-awards-entry-visual ${
                        achievement.type === "image"
                          ? "has-award-image"
                          : "has-award-placeholder"
                      }`}
                    >
                      {achievement.type === "image" ? (
                        <img
                          src={achievement.image}
                          alt="State Honour Grand Medal award presented to Dr. Fareeda Adusei Wilson"
                          loading="lazy"
                        />
                      ) : (
                        <div className="amh-awards-placeholder-content">
                          <div className="amh-awards-placeholder-icon">
                            <Icon size={58} strokeWidth={1.4} />
                          </div>

                          <span className="amh-awards-placeholder-year">
                            {achievement.year}
                          </span>

                          <span className="amh-awards-placeholder-label">
                            {achievement.label}
                          </span>
                        </div>
                      )}

                      <span className="amh-awards-visual-badge">
                        <Icon size={15} />
                        {achievement.label}
                      </span>
                    </div>

                    {/* AWARD DETAILS */}
                    <div className="amh-awards-entry-content">

                      <div className="amh-awards-entry-top">
                        <div className="amh-awards-entry-icon">
                          <Icon size={25} />
                        </div>

                        <span className="amh-awards-entry-year">
                          {achievement.year}
                        </span>
                      </div>

                      <span className="amh-awards-entry-category">
                        {achievement.category}
                      </span>

                      <h3>{achievement.title}</h3>

                      {achievement.description && (
                        <p>{achievement.description}</p>
                      )}

                      <div className="amh-awards-entry-footer">
                        <span>
                          <Award size={16} />
                          Ahmadiyya Muslim Hospital, Daboase
                        </span>
                      </div>

                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="amh-awards-closing">
        <div className="amh-awards-page-container">
          <ScrollReveal direction="up">
            <div className="amh-awards-closing-content">
              <div>
                <span>AHMADIYYA MUSLIM HOSPITAL</span>
                <h2>
                  Committed to quality care and service to humanity.
                </h2>
              </div>

              <Link
                to="/contact"
                className="amh-awards-contact-button"
              >
                Contact Us
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </main>
  );
};

export default Awards;
