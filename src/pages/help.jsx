import { useState } from "react";
import helpData from "../data/help.json";
import "./HelpSupport.css";

export default function HelpSupport() {
  const [activeSectionId, setActiveSectionId] = useState(helpData.faqSections[0].id);
  const [openQuestionId, setOpenQuestionId] = useState(null);

  const handleSectionClick = (id) => {
    setActiveSectionId(id);
    setOpenQuestionId(null); // Reset any open question
  };

  const toggleQuestion = (id) => {
    setOpenQuestionId((prev) => (prev === id ? null : id));
  };

  const activeSection = helpData.faqSections.find((s) => s.id === activeSectionId);

  return (
    <div className="help-wrapper">
      <div className="left-menu">
        {helpData.faqSections.map((section) => (
          <button
            key={section.id}
            className={`menu-item ${section.id === activeSectionId ? "active" : ""}`}
            onClick={() => handleSectionClick(section.id)}
          >
            {section.title}
          </button>
        ))}
      </div>

      <div className="faq-container">
        <h2 className="faq-title">{activeSection.title}</h2>
        {activeSection.questions.map((q) => (
          <div key={q.id} className="faq-item">
            <button className="faq-question" onClick={() => toggleQuestion(q.id)}>
              ❯ {q.question}
            </button>
            {openQuestionId === q.id && (
              <div className="faq-answer">{q.answer}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
