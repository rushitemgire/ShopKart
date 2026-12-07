import React from "react";
import { Link } from "react-router-dom";
import './About.css';


const brands = [
  { id: 1, name: "Samsung", image: "https://cdn.simpleicons.org/samsung" },
  { id: 2, name: "boAt", image: "https://cdn.simpleicons.org/boat" },
  { id: 3, name: "Puma", image: "https://cdn.simpleicons.org/puma" },
  { id: 4, name: "LG", image: "https://cdn.simpleicons.org/lg" },
  { id: 5, name: "Philips", image: "https://www.google.com/s2/favicons?domain=philips.com&sz=128" },
  { id: 6, name: "The Ordinary", image: "https://www.google.com/s2/favicons?domain=theordinary.com&sz=128" },
  { id: 7, name: "Nivea", image: "https://www.google.com/s2/favicons?domain=nivea.in&sz=128" },
  { id: 8, name: "Himalaya", image: "https://www.google.com/s2/favicons?domain=himalayawellness.in&sz=128" },
  { id: 9, name: "Apple", image: "https://cdn.simpleicons.org/apple" },
  { id: 10, name: "Fastrack", image: "https://www.google.com/s2/favicons?domain=fastrack.in&sz=128" },
  { id: 11, name: "Amazon", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMZKPlCCc9qrsWdDaKQDrzQ1rV4fzMZAHbhjB7AlPp8w&s" },
  { id: 12, name: "Levi's", image: "https://www.google.com/s2/favicons?domain=levi.com&sz=128" },
  { id: 13, name: "Nike", image: "https://cdn.simpleicons.org/nike" },
  { id: 14, name: "Adidas", image: "https://cdn.simpleicons.org/adidas" },
  { id: 15, name: "Zara", image: "https://cdn.simpleicons.org/zara" },
  { id: 16, name: "H&M", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWePwU98L0op9Zvi_rwbZVxR3AKE70kUdeFt1YowqhSQ&s" },
  { id: 17, name: "Canon", image: "https://www.google.com/s2/favicons?domain=canon.com&sz=128" },
  { id: 18, name: "Dyson", image: "https://www.google.com/s2/favicons?domain=dyson.com&sz=128" },
  { id: 19, name: "Intel", image: "https://cdn.simpleicons.org/intel" },
  { id: 20, name: "Ray-Ban", image: "https://www.google.com/s2/favicons?domain=ray-ban.com&sz=128" }
];


function About() {
  return (
    <>
      <main className="about-page">
        <section className="about-hero">
          <div className="about-content">
            <div className="about-label">
              <span></span>
              ABOUT US
            </div>

            <h1>
              About <span>us</span>
            </h1>

            <h2>
              {" "}
              Making everyday shopping simpler, <br /> faster and more
              enjoyable.{" "}
            </h2>

            <p>
              At ShopKart, we believe great products should be accessible to
              everyone. We are an online shopping destination offering a wide
              range of high-quality products at great prices, delivered right to
              your doorstep.
            </p>

            <p>
              From fashion and electronics to home essentials and more — we're
              here to make shopping easier, better, and more delightful for you.
            </p>

            <div className="about-buttons">
              <Link to="/products" className="shop-btn">
                Shop now
                <span>→</span>
              </Link>

              <a href="#brands" className="learn-btn">
                Learn more
              </a>
            </div>
            <div className="about-tagline">
              Shop Smarter, Live Better
              <span></span>
            </div>
          </div>
        </section>

        <section className="brands-section" id="brands">
          <div className="brands-heading">
            <h2>Trusted by leading brands</h2>

            <p>
              We're proud to partner with some of the world's most trusted
              brands to bring you the best products and shopping experience.
            </p>
          </div>

          <div className="brands-grid">
            {brands.map((brand) => (
              <div className="brand-item" key={brand.id}>
                <img src={brand.image} alt={brand.name} />
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default About;
