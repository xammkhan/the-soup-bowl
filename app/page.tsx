
"use client";

import { useState } from "react";

type Dish = {
  name: string;
  category: string;
  description: string;
  image: string;
};

const dishes: Dish[] = [
  {
    name: "Special Soup",
    category: "Soups",
    description: "A comforting bowl packed with flavour.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85",
  },
  {
    name: "Thai Clear Soup",
    category: "Soups",
    description: "A light and flavourful soup experience.",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=85",
  },
  {
    name: "Chicken Manchurian",
    category: "Chinese",
    description: "A classic favourite with rich, savoury sauce.",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=900&q=85",
  },
  {
    name: "Chicken Shashlik",
    category: "Chinese",
    description: "A delicious combination of chicken and vegetables.",
    image:
      "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=900&q=85",
  },
  {
    name: "Chicken Chowmein",
    category: "Noodles",
    description: "Stir-fried noodles with delicious flavours.",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900&q=85",
  },
  {
    name: "Egg Rice",
    category: "Rice",
    description: "A classic rice favourite for every occasion.",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900&q=85",
  },
];

const categories = ["All", "Soups", "Chinese", "Noodles", "Rice"];
const phone = "923274111138";

export default function Home() {
  const [menu, setMenu] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredDishes =
    menu === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === menu);

  const whatsappMessage = encodeURIComponent(
    "Hello The Soup Bowl! I would like to know more about your menu."
  );

  const navItems = [
    ["Home", "#home"],
    ["Our Menu", "#menu"],
    ["Our Story", "#about"],
    ["Location", "#location"],
    ["Contact", "#contact"],
  ];

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar" aria-label="Main navigation">
        <a
          href="#home"
          className="logo"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="The Soup Bowl home"
        >
          THE <span>SOUP</span> BOWL
          <small>AUTHENTIC CHINESE FLAVOURS</small>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileMenuOpen}
          aria-controls="main-navigation"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        <div
          id="main-navigation"
          className={`nav-links ${mobileMenuOpen ? "nav-open" : ""}`}
        >
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>

        <a href="#menu" className="nav-button">
          Explore Menu <span>↗</span>
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">✦ GOOD FOOD. GREAT MOMENTS. ✦</p>

          <h1>
            Discover the
            <br />
            Art of <span>Flavour.</span>
          </h1>

          <p className="hero-description">
            From comforting soups to delicious Chinese favourites,
            discover a dining experience made to delight your taste buds.
            Your next favourite meal awaits at The Soup Bowl.
          </p>

          <div className="hero-actions">
            <a href="#menu" className="primary-button">
              Explore Our Menu <span>→</span>
            </a>

            <a href="#about" className="secondary-button">
              Discover Our Story
            </a>
          </div>

          <div className="hero-note">
            <span>✦</span> A little flavour. A lot of happiness.
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1400&q=90"
            alt="Chinese-style food served in a restaurant"
            fetchPriority="high"
          />

          <div className="image-label">
            <span>THE SOUP BOWL EXPERIENCE</span>
            <strong>Made Fresh, Served Hot.</strong>
          </div>

          <div className="hero-image-accent" aria-hidden="true">
            ✦
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" aria-label="Restaurant highlights">
        <div><span>✦</span> Freshly Prepared</div>
        <div><span>✦</span> Chinese Food Favourites</div>
        <div><span>✦</span> Made With Passion</div>
      </section>

      {/* MENU */}
      <section className="menu-section" id="menu">
        <div className="section-heading">
          <p className="eyebrow">A WORLD OF FLAVOUR</p>
          <h2>
            Something Delicious,
            <br />
            <span>For Every Craving.</span>
          </h2>
          <p>
            Explore our selection of Chinese food favourites
            and discover something you'll love.
          </p>
        </div>

        <div className="categories" aria-label="Filter menu by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setMenu(category)}
              className={menu === category ? "active" : ""}
              aria-pressed={menu === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="dish-grid" aria-live="polite">
          {filteredDishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <div className="dish-image">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                />
                <span className="dish-tag">{dish.category}</span>
              </div>

              <div className="dish-info">
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>

                <a
                  href={`https://wa.me/${phone}?text=${encodeURIComponent(
                    `Hello! I would like to enquire about ${dish.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dish-link"
                >
                  Enquire About This Dish <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="demo-note">
          Independent concept demo. Images are illustrative.
          Menu details and prices are subject to restaurant confirmation.
        </p>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1100&q=85"
            alt="Restaurant dining interior"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <p className="eyebrow">A LITTLE ABOUT US</p>

          <h2>
            Good Food.
            <br />
            <span>Great Memories.</span>
          </h2>

          <p>
            Great meals are about more than just food.
            They are about flavour, comfort and the moments
            we share around the table.
          </p>

          <p>
            From comforting soups to Chinese food favourites,
            The Soup Bowl invites you to enjoy something special.
          </p>

          <a href="#location" className="primary-button">
            Find Our Restaurant <span>→</span>
          </a>
        </div>
      </section>

      {/* LOCATION */}
      <section className="location-section" id="location">
        <div className="section-heading">
          <p className="eyebrow">WE'RE EASY TO FIND</p>
          <h2>
            Come <span>Visit Us.</span>
          </h2>
          <p>
            Find The Soup Bowl in Lahore and plan your visit.
          </p>
        </div>

        <div className="location-grid">
          <div className="location-details">
            <div className="contact-item">
              <span className="contact-icon">⌖</span>
              <div>
                <h3>Our Location</h3>
                <p>
                  FCV9+M9C, KB Colony, New Airport Road,
                  near Yasir Broast, Cantt, Lahore.
                </p>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">☎</span>
              <div>
                <h3>Call Us</h3>
                <a href={`tel:+${phone}`}>+92 327 4111138</a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">◷</span>
              <div>
                <h3>Opening Hours</h3>
                <p>Daily: 2:00 PM – 2:00 AM</p>
                <small>Hours subject to confirmation.</small>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=The+Soup+Bowl+KB+Colony+New+Airport+Road+Lahore"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
            >
              Get Directions <span>↗</span>
            </a>
          </div>

          <div className="map-container">
            <iframe
              title="The Soup Bowl location map"
              src="https://maps.google.com/maps?q=The%20Soup%20Bowl%2C%20KB%20Colony%2C%20New%20Airport%20Road%2C%20Lahore&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-section" id="contact">
        <p className="eyebrow">YOUR TABLE OF FLAVOUR AWAITS</p>

        <h2>
          Make Your Next Meal
          <br />
          <span>Something Special.</span>
        </h2>

        <p>
          Have a question or want to know more about our menu?
          We'd love to hear from you.
        </p>

        <div className="contact-actions">
          <a
            href={`https://wa.me/${phone}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            Chat on WhatsApp <span>↗</span>
          </a>

          <a href={`tel:+${phone}`} className="secondary-button">
            Call Restaurant
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <a href="#home" className="logo">
          THE <span>SOUP</span> BOWL
        </a>

        <p>
          © 2026 The Soup Bowl. Independent website concept demo.
        </p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${phone}?text=${whatsappMessage}`}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Soup Bowl on WhatsApp"
      >
        <span aria-hidden="true">☏</span>
      </a>
    </main>
  );
}
