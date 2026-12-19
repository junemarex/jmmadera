"use client";

import { useState } from "react";

type ImageInfo = {
  src: string;
  alt: string;
};

const photos: ImageInfo[] = [
  { src: "/photos/mata.jpg", alt: "Photo of Mata" },
  { src: "/photos/ua.jpg", alt: "Photo of UA" },
  { src: "/photos/net.jpeg", alt: "Photo of Net" },
  { src: "/photos/ap.jpeg", alt: "Photo of AP" },
];

type JournalEntry = ImageInfo & {
  day: string;
  date: string;
  title: string;
};

const journalEntries: JournalEntry[] = [
  {
    day: "",
    date: "",
    title: "MATA TECHNOLOGIES, INC.",
    src: "/journal/matajournal.jpg",
    alt: "Photo of the MATA journal entry",
  },
  {
    day: "",
    date: "",
    title: "MARIOSOFT SOLUTIONS, INC.",
    src: "/journal/mariosoft.jpg",
    alt: "Photo of the MARIOSOFT journal entry",
  },
  {
    day: "",
    date: "",
    title: "CUBEWORKS TECHNOLOGY CONSULTING AND SOLUTIONS, INC.",
    src: "/journal/cubeworksjournal.jpg",
    alt: "Photo of my third journal entry",
  },
  {
    day: "",
    date: "",
    title: "SANSAN GLOBAL DEVELOPMENT CENTER, INC.",
    src: "/journal/sansanjournal.jpg",
    alt: "Photo of my third journal entry",
  },
  {
    day: "",
    date: "",
    title: "RIVAN IT CEBU",
    src: "/journal/rivanjournal.jpg",
    alt: "Photo of my third journal entry",
  },
  {
    day: "",
    date: "",
    title: "PAGASA VISAYAS PLANETARIUM",
    src: "/journal/pagasajournal.jpg",
    alt: "Photo of my third journal entry",
  },
];

const certificates: ImageInfo[] = [
  {
    src: "/certificates/etcertificate.jpg",
    alt: "Educational Tour Certificate",
  },
];

export default function Home() {
  const [viewingImage, setViewingImage] = useState<ImageInfo | null>(null);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top">
          JM Madera
        </a>

        <nav aria-label="Main navigation">
          <a href="#photos">Photos</a>
          <a href="#journal">Journal</a>
          <a href="#certificates">Certificates</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-inner">
          <h1>June Marex B. Madera</h1>

          <p className="hero-copy">
            Hi! I&apos;m June Marex, a BSIT student with experience building
            websites and a foundation in web development. I&apos;m adaptable,
            self-motivated, and eager to strengthen my skills and grow through
            hands-on experience.
          </p>

          <a className="hero-link" href="#photos">
            Come take a look <span aria-hidden="true">↓</span>
          </a>
        </div>

        <span
          className="hero-decoration decoration-one"
          aria-hidden="true"
        >
          ✳
        </span>
        <span
          className="hero-decoration decoration-two"
          aria-hidden="true"
        >
          ✳
        </span>
      </section>

      <section className="section" id="photos">
        <div className="section-heading">
          <div>
            <h2>Photos</h2>
          </div>
        </div>

        <div className="photo-grid">
          {photos.map((photo, index) => (
            <figure
              className={`photo-card photo-${index + 1}`}
              key={photo.src}
            >
              <button
                className="image-trigger"
                type="button"
                onClick={() => setViewingImage(photo)}
                aria-label={`View ${photo.alt}`}
              >
                <img src={photo.src} alt={photo.alt} />
              </button>

              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="journal-section" id="journal">
        <div className="section journal-inner">
          <div className="section-heading">
            <div>
              <h2>Journal</h2>
            </div>
          </div>

          <div className="journal-list">
            {journalEntries.map((entry) => (
              <article className="journal-entry" key={entry.src}>
                <div className="entry-date">
                  <span>{entry.day}</span>
                  <span>{entry.date}</span>
                </div>

                <div className="entry-content">
                  <h3>{entry.title}</h3>

                  <button
                    className="image-trigger"
                    type="button"
                    onClick={() => setViewingImage(entry)}
                    aria-label={`View ${entry.alt}`}
                  >
                    <img
                      className="journal-photo"
                      src={entry.src}
                      alt={entry.alt}
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section keepsakes-section" id="certificates">
        <div className="section-heading">
          <div>
            <h2>Certificates</h2>
          </div>
        </div>

        <div className="certificate-list">
          {certificates.map((certificate, index) => (
            <figure className="certificate" key={certificate.src}>
              <span className="certificate-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <button
                className="image-trigger"
                type="button"
                onClick={() => setViewingImage(certificate)}
                aria-label={`View ${certificate.alt}`}
              >
                <img
                  className="certificate-photo"
                  src={certificate.src}
                  alt={certificate.alt}
                />
              </button>

              <figcaption className="certificate-info"></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>June Marex B. Madera</span>
        <a href="#top">Back to the beginning ↑</a>
      </footer>

      {viewingImage !== null && (
        <div
          className="image-viewer"
          onClick={() => setViewingImage(null)}
          role="presentation"
        >
          <button
            className="image-viewer-close"
            type="button"
            onClick={() => setViewingImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <img
            className="image-viewer-photo"
            src={viewingImage.src}
            alt={viewingImage.alt}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
