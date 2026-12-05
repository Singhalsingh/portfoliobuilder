import React from "react";
import { useNavigate } from "react-router-dom";
import TemplateCard from "./components/TemplateCard";
import "./styles/template.css";

// Dynamic keys ko PublicPortfolio ke mapping styles se fully align kar diya hai
const templates = [
  {
    id: "modern-developer", // consistent with "modern-developer" switcher
    name: "Modern Developer",
    category: "Developer",
    description:
      "A modern portfolio for developers to showcase their skills, projects and experience.",
    accentColor: "#38bdf8",
    popular: true,
  },
  {
    id: "professional",
    name: "Professional",
    category: "Corporate",
    description:
      "A clean and professional design for job seekers and working professionals.",
    accentColor: "#a78bfa",
    popular: false,
  },
  {
    id: "data-analyst",
    name: "Data Analyst",
    category: "Analytics",
    description:
      "Highlight your data analysis projects, technical skills and problem-solving abilities.",
    accentColor: "#34d399",
    popular: true,
  },
  {
    id: "creative",
    name: "Creative Portfolio",
    category: "Creative",
    description:
      "A stylish layout for designers, creators and people with creative projects.",
    accentColor: "#fb7185",
    popular: false,
  },
  {
    id: "student",
    name: "Student Portfolio",
    category: "Student",
    description:
      "Showcase your education, internships, certifications and college projects.",
    accentColor: "#fbbf24",
    popular: false,
  },
  {
    id: "minimal",
    name: "Minimal Portfolio",
    category: "Minimal",
    description:
      "A simple and elegant portfolio that focuses on your work and achievements.",
    accentColor: "#e5e7eb",
    popular: false,
  },
];

function Templates() {
  const navigate = useNavigate();

  const handleSelectTemplate = (template) => {
    // 1. Browser/LocalState mein dynamic template set kiya
    localStorage.setItem("selectedTemplate", template.id);

    // 2. Draft object ko check karke agar saved hai toh update kar do, warna fresh save karo
    try {
      const existingDraft = JSON.parse(localStorage.getItem("portfolioDraft") || "{}");
      existingDraft.template = template.id;
      localStorage.setItem("portfolioDraft", JSON.stringify(existingDraft));
    } catch (e) {
      console.error("Draft update error: ", e);
    }

    // 3. User ko form field par redirect kiya jahan query select parameter link ho sake
    // Agar form page pehle se variables handle karta hai, toh yeh seamless chalega!
    navigate(`/create?template=${encodeURIComponent(template.id)}`); 
  };

  return (
    <div className="templates-page">
      <header className="templates-heading">
        <span className="templates-eyebrow">YOUR CAREER, YOUR STYLE</span>

        <h1>
          Choose Your <span>Portfolio Template</span>
        </h1>

        <p>
          Select a design that represents you. Build your professional
          portfolio and showcase your skills, projects and achievements.
        </p>
      </header>

      <div className="templates-summary">
        <span>{templates.length} Templates Available</span>
        <span>Responsive Designs</span>
        <span>Easy Customization</span>
      </div>

      <section className="templates-grid">
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onSelect={handleSelectTemplate}
          />
        ))}
      </section>

      <footer className="templates-footer">
        <p>
          Choose your template today and start building your professional
          identity.
        </p>
      </footer>
    </div>
  );
}

export default Templates;
