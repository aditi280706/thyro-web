import { useState } from "react";
import packages from "./data/packages";
import tests from "./data/tests";

function App() {
  const [search, setSearch] = useState("");

  const filteredPackages = packages.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredTests = tests.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalResults =
    filteredPackages.length + filteredTests.length;

  return (
    <div className="app">
      <header className="header">
        <img
          src="/logo/logo.jpg"
          alt="Thyrocare"
          className="logo"
        />

        <div>
          <h1>THYROCARE</h1>
          <p>Advanced Diagnostic Centre</p>
        </div>
      </header>

      <section className="hero">
        <h2>Book Thyrocare Tests Online</h2>

        <p>
          Home Collection • Fast Reports • Affordable Packages
        </p>

        <input
          type="text"
          placeholder="Search tests or packages..."
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <p className="results-count">
          Showing {totalResults} results
        </p>
      </section>

      <section className="why-us">
        <h2>Why Choose Us?</h2>

        <div className="why-grid">
          <div className="why-card">
            <h3>🏠 Home Collection</h3>
            <p>Sample collection at your doorstep.</p>
          </div>

          <div className="why-card">
            <h3>⚡ Fast Reports</h3>
            <p>Quick and reliable report delivery.</p>
          </div>

          <div className="why-card">
            <h3>🔬 Accurate Testing</h3>
            <p>Trusted Thyrocare diagnostic network.</p>
          </div>

          <div className="why-card">
            <h3>💰 Affordable Prices</h3>
            <p>Quality testing at competitive rates.</p>
          </div>
        </div>
      </section>

      <section className="packages">
        <h2>Health Packages</h2>

        <div className="cards-grid">
          {filteredPackages.map((item) => (
            <div className="package-card" key={item.name}>
              <a
                href={item.image}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="package-image"
                />
              </a>

              <div className="package-content">
                <h3>{item.name}</h3>

                <p className="price">{item.price}</p>

                <div className="package-buttons">
                  <a
                    href={item.image}
                    target="_blank"
                    rel="noreferrer"
                    className="view-btn"
                  >
                    Preview
                  </a>

                  <a
                    href={`https://wa.me/919569517193?text=I want to book ${item.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="book-btn"
                  >
                    Book
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="packages">
        <h2>Tests</h2>

        <div className="cards-grid">
          {filteredTests.map((item) => (
            <div className="package-card" key={item.name}>
              <a
                href={item.image}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="package-image"
                />
              </a>

              <div className="package-content">
                <h3>{item.name}</h3>

                <p className="price">{item.price}</p>

                <div className="package-buttons">
                  <a
                    href={item.image}
                    target="_blank"
                    rel="noreferrer"
                    className="view-btn"
                  >
                    Preview
                  </a>

                  <a
                    href={`https://wa.me/919569517193?text=I want to book ${item.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="book-btn"
                  >
                    Book
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="service-banner">
        <div className="service-card">
          <h3>📞 Contact Us</h3>

          <p>+91 95695 17193</p>

          <p>
            Shop no. 01, Ground floor,
            Manjhara Piper Khera G/E,
            Shuklaganj, Unnao,
            Uttar Pradesh-209861
          </p>

          <div className="contact-buttons">
            <a
              href="tel:+919569517193"
              className="call-btn"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/919569517193"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-btn"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <h3>THYROCARE</h3>

        <p>Advanced Diagnostic Centre</p>

        <p>📞 +91 95695 17193</p>

        <p>
          Shop no. 01, Ground floor,
          Manjhara Piper Khera G/E,
          Shuklaganj, Unnao,
          Uttar Pradesh-209861
        </p>

        <p className="copyright">
          © 2026 All Rights Reserved
        </p>
      </footer>

      <a
        href="https://wa.me/919569517193"
        target="_blank"
        rel="noreferrer"
        className="wa-float"
      >
        💬
      </a>

      <a
        href="tel:+919569517193"
        className="call-float"
      >
        📞
      </a>
    </div>
  );
}

export default App;