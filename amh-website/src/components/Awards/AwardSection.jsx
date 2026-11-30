
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  Trophy,
  Medal,
  ShieldCheck,
} from "lucide-react";

import ScrollReveal from "../../components/ScrollReveal";
import awardImage from "../../assets/award new.png";

import "./AwardSection.css";

const achievements = [
  {
    id: 1,
    year: "2018",
    category: "Regional Awards",
    title:
      "Best performing hospital in District Health Information Management System (DHIMS)",
    icon: Trophy,
    type: "placeholder",
    label: "Regional Recognition",
  },
  {
    id: 2,
    year: "State Honour",
    category: "Health Service Category",
    title: "Grand Medal",
    description:
      "We are proud to announce that our Medical Director, Dr. Fareeda Adusei Wilson was conferred with the State Honour of the Grand Medal Award by the President of the Republic of Ghana in recognition of her outstanding contributions to healthcare delivery and dedicated service to humanity delivery particularly in maternal and child health.",
    image: awardImage,
    type: "image",
    icon: Medal,
    label: "Individual Honour",
  },
  {
    id: 3,
    year: "2026",
    category: "Regional Peer Review Exercise",
    title: "1st Place, Western Region",
    description:
      "Ahmadiyya Muslim Hospital, Daboase, emerged as the overall first-place facility in the 2026 Regional Peer Review Exercise in the Western Region, demonstrating our commitment to quality, accountability, and excellence in healthcare delivery.",
    icon: ShieldCheck,
    type: "placeholder",
    label: "Regional Achievement",
  },
];

const AwardSection = () => {
  return (
    <section className="amh-awards-section">
      <div className="amh-awards-container">

        <ScrollReveal direction="up">
          <div className="amh-awards-heading">
            <div className="amh-awards-heading-icon">
              <Award size={23} />
            </div>

            <h2>
              Awards & <span>Achievements</span>
            </h2>

            <p>
              Recognising our commitment to quality healthcare,
              professional excellence, and service to humanity.
            </p>
          </div>
        </ScrollReveal>

        <div className="amh-awards-grid">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <ScrollReveal key={achievement.id} direction="up">
                <article className="amh-award-card">

                  <div
                    className={`amh-award-card-visual ${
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
                      <div className="amh-award-placeholder-content">
                        <div className="amh-award-placeholder-icon">
                          <Icon size={48} strokeWidth={1.4} />
                        </div>

                        <span className="amh-award-placeholder-year">
                          {achievement.year}
                        </span>

                        <span className="amh-award-placeholder-text">
                          {achievement.label}
                        </span>
                      </div>
                    )}

                    <span className="amh-award-card-label">
                      <Icon size={15} />
                      {achievement.label}
                    </span>
                  </div>

                  <div className="amh-award-card-content">
                    <span className="amh-award-card-category">
                      {achievement.category}
                    </span>

                    <span className="amh-award-card-year">
                      {achievement.year}
                    </span>

                    <h3>{achievement.title}</h3>

                    {achievement.description && (
                      <p>{achievement.description}</p>
                    )}
                  </div>

                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal direction="up">
          <div className="amh-awards-bottom">
            <p>Discover more about our awards and achievements.</p>

            <Link to="/awards" className="amh-awards-button">
              View All Awards
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default AwardSection;
