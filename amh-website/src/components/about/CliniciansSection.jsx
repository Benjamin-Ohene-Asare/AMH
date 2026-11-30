
import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Stethoscope,
  X,
  UserRound,
} from "lucide-react";

import ScrollReveal from "../../components/ScrollReveal";
import "./CliniciansSection.css";

import dr1 from "../../assets/dr1.avif";
import dr2 from "../../assets/dr2.avif";
import dr3 from "../../assets/dr3.avif";
import jemima from "../../assets/jemima.avif";
import seth from "../../assets/seth.avif";

const clinicians = [
  {
    name: "Dr. Charles Appiah",
    role: "Senior Specialist",
    image: dr1,
    bio: "A highly experienced Senior Specialist with over 20 years of dedicated clinical practice, performing a wide range of general surgeries. He provides comprehensive patient management across the facility, ensuring high standards of surgical care, accurate diagnosis, and effective treatment outcomes.",
  },
  {
    name: "Ms. Edna Duah",
    role: "Principal Clinician",
    image: dr2,
    bio: "A dedicated Principal Clinician with several years of progressive experience in the medical field, providing comprehensive care across inpatient, outpatient, and emergency settings. She is responsible for leading the clinical unit, overseeing prescribers, and ensuring the highest standards of patient management.",
  },
  {
    name: "Dr. Seth Takyi",
    role: "Medical Officer",
    image: seth,
    bio: "Dr. Seth Takyi is a passionate and driven medical officer with a keen interest in surgery, internal medicine, and emergency medicine. Known for his commitment to patient-centered care, he combines clinical precision with a hands-on approach, ensuring that every patient receives thorough and compassionate treatment. Throughout his practice, Dr. Takyi has developed a reputation for quick, effective decision-making in high-pressure situations, particularly in emergency settings, while maintaining a strong foundation in general medicine and surgical care. He is also deeply committed to continuous learning, staying abreast of the latest advancements in medicine to provide the highest standard of care. Outside the hospital, Dr. Takyi channels his energy and teamwork skills into football, both playing and watching the sport he loves. This passion reflects his belief in collaboration, strategy, and perseverance, qualities he brings into his medical practice every day.",
  },
  {
    name: "Dr. Gosh Rockson",
    role: "Medical Officer",
    image: dr3,
    bio: "Dr. Rockson Gosh is a dedicated Medical Officer with experience in General Surgery, Internal Medicine, and Pediatrics. He is committed to providing patient-centered, evidence-based care with professionalism and compassion. He has experience in the assessment and management of both emergency and routine cases and works collaboratively within multidisciplinary teams to ensure optimal patient outcomes. Dr. Gosh values clear communication, continuous learning, and delivering healthcare that prioritizes patient safety and dignity.",
  },
  {
    name: "Dr. Jemima Obeng",
    role: "General Dentist",
    image: jemima,
    bio: "A diligent and compassionate general dentist and oral health enthusiast with adept knowledge in clinical skills. Responsible for basic and comprehensive dental care for patients as well as management of clinical needs.",
  },
];

const CliniciansSection = () => {
  const [selectedClinician, setSelectedClinician] = useState(null);

  useEffect(() => {
    if (!selectedClinician) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedClinician(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedClinician]);

  return (
    <section className="amh-clinicians-section">
      <div className="amh-clinicians-container">

        <ScrollReveal direction="up">
          <div className="amh-clinicians-heading">
            <span>OUR CLINICAL TEAM</span>

            <h2>
              Providing you with the best
              <br />
              <span>Clinicians for the best care.</span>
            </h2>

            <p>
              Meet our dedicated healthcare professionals committed to
              delivering quality care with expertise, compassion,
              and professionalism.
            </p>
          </div>
        </ScrollReveal>

        <div className="amh-clinicians-grid">
          {clinicians.map((clinician, index) => (
            <ScrollReveal
              key={clinician.name}
              direction="up"
              delay={index * 0.12}
            >
              <article className="amh-clinician-card">
                <div className="amh-clinician-image">
                  <img
                    src={clinician.image}
                    alt={clinician.name}
                    loading="lazy"
                  />
                </div>

                <div className="amh-clinician-info">
                  <span className="amh-clinician-role">
                    <Stethoscope size={14} />
                    {clinician.role}
                  </span>

                  <h3>{clinician.name}</h3>

                  <p>
                    {clinician.bio.length > 115
                      ? `${clinician.bio.slice(0, 115).trim()}...`
                      : clinician.bio}
                  </p>

                  <div className="amh-clinician-card-bottom">
                    <span>Dedicated to Quality Care</span>

                    <button
                      type="button"
                      className="amh-clinician-view-more"
                      onClick={() => setSelectedClinician(clinician)}
                      aria-label={`View full profile of ${clinician.name}`}
                    >
                      View More
                      <ArrowUpRight size={17} />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {selectedClinician && (
        <div
          className="amh-clinician-modal-overlay"
          onClick={() => setSelectedClinician(null)}
        >
          <div
            className="amh-clinician-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="amh-clinician-modal-name"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="amh-clinician-modal-close"
              onClick={() => setSelectedClinician(null)}
              aria-label="Close clinician profile"
            >
              <X size={22} />
            </button>

            <div className="amh-clinician-modal-image">
              <img
                src={selectedClinician.image}
                alt={selectedClinician.name}
              />
            </div>

            <div className="amh-clinician-modal-content">
              <span className="amh-clinician-modal-role">
                <Stethoscope size={15} />
                {selectedClinician.role}
              </span>

              <h2 id="amh-clinician-modal-name">
                {selectedClinician.name}
              </h2>

              <div className="amh-clinician-modal-divider" />

              <h4>
                <UserRound size={17} />
                Professional Profile
              </h4>

              <p>{selectedClinician.bio}</p>

              <div className="amh-clinician-modal-footer">
                <Stethoscope size={18} />
                <span>Dedicated to Quality Care</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CliniciansSection;
