export default function About({ data, navigate }) {
  return (
    <div className="page about-page">
      <button type="button" className="back-link" onClick={() => navigate("/today")}>
        {data.about.backLabel}
      </button>
      <header className="page-head">
        <h1>{data.about.title}</h1>
      </header>
      {data.about.sections.map((section) => (
        <section key={section.heading} className="about-section">
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      <p className="about-footer">{data.about.footer}</p>
    </div>
  );
}
