import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { ArrowRight, Package, Globe2, ShieldCheck, Truck, Mail, MapPin, Sparkles } from "lucide-react";
import "./styles.css";

function Button({ children, variant = "solid", className = "" }) {
  return <button className={`btn ${variant === "outline" ? "btn-outline" : "btn-solid"} ${className}`}>{children}</button>;
}

function EasyGouWebsite() {
  return (
    <div className="page">
      <header className="header">
        <div className="container header-inner">
          <div className="brand-wrap">
            <div className="brand-logo">EG</div>
            <div>
              <p className="brand-name">EasyGou</p>
              <p className="brand-subtitle">Netherlands</p>
            </div>
          </div>
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#products">Products</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href="mailto:info@easygou.nl"><Button>Contact</Button></a>
        </div>
      </header>

      <main>
        <section className="hero section">
          <div className="glow glow-right" />
          <div className="glow glow-left" />
          <div className="container hero-grid">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="badge"><Sparkles size={16} /> European sourcing & trading partner</div>
              <h1>Smart trade between Europe and Asia.</h1>
              <p className="hero-text">EasyGou is a Netherlands-based trading company focused on sourcing, distribution and export of beauty, fragrance, personal care and lifestyle products.</p>
              <div className="hero-actions">
                <a href="#contact"><Button className="large">Work with us <ArrowRight size={18} /></Button></a>
                <a href="#services"><Button variant="outline" className="large">View services</Button></a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
              <div className="feature-card-wrap">
                <div className="feature-card">
                  <p className="eyebrow light">EasyGou NL</p>
                  <h2>Beauty · Fragrance · Lifestyle</h2>
                  <p>Flexible sourcing, careful packing and international trade support from the Netherlands.</p>
                  <div className="mini-grid">
                    <div>EU</div><div>Asia</div><div>B2B</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container narrow">
            <p className="eyebrow">About EasyGou</p>
            <h2>A practical trading partner based in the Netherlands.</h2>
            <p>EasyGou supports cross-border trade with hands-on experience in purchasing, logistics, documentation, packaging and export coordination. We work with selected suppliers and customers across Europe and Asia.</p>
          </div>
        </section>

        <section id="services" className="section white-section">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Services</p><h2>What we do</h2></div>
              <p>From product sourcing to export preparation, we help make international trade smoother and more reliable.</p>
            </div>
            <div className="cards four">
              {[
                { icon: Globe2, title: "Sourcing", text: "Finding suitable suppliers and products in Europe and Asia." },
                { icon: Package, title: "Purchasing", text: "Order coordination, supplier communication and quality follow-up." },
                { icon: Truck, title: "Logistics", text: "Packing, shipping preparation and export support." },
                { icon: ShieldCheck, title: "Compliance", text: "Document collection and product information support for B2B trade." },
              ].map((item) => <div className="card" key={item.title}><div className="icon"><item.icon size={24} /></div><h3>{item.title}</h3><p>{item.text}</p></div>)}
            </div>
          </div>
        </section>

        <section id="products" className="section">
          <div className="container">
            <div className="narrow left"><p className="eyebrow">Product focus</p><h2>Selected categories</h2><p>We focus on consumer products with strong everyday value and brand potential.</p></div>
            <div className="cards three">
              {["Perfume & fragrance", "Skincare & beauty", "Home fragrance", "Personal care", "Lifestyle goods", "B2B sourcing projects"].map((name) => <div className="category" key={name}>{name}</div>)}
            </div>
          </div>
        </section>

        <section className="dark-section section">
          <div className="container dark-grid">
            <div><p className="eyebrow light">Why EasyGou</p><h2>Flexible, careful and business-minded.</h2></div>
            <div className="why-list">
              {["Based in the Netherlands, close to European markets.", "Experience with beauty, fragrance and consumer goods.", "Hands-on support in purchasing, packing and logistics.", "Clear communication with suppliers and customers."].map((text) => <div key={text}>{text}</div>)}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container contact-box">
            <div className="contact-grid">
              <div><p className="eyebrow">Contact</p><h2>Let’s build your next sourcing project.</h2><p>For product sourcing, wholesale cooperation or export enquiries, contact EasyGou in the Netherlands.</p></div>
              <div className="contact-card">
                <div><Mail size={20} /><a href="mailto:info@easygou.nl">info@easygou.nl</a></div>
                <div><Globe2 size={20} /><span>www.easygou.nl</span></div>
                <div><MapPin size={20} /><span>Tiel, The Netherlands</span></div>
                <a href="mailto:info@easygou.nl"><Button className="full large">Send enquiry</Button></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} EasyGou. All rights reserved.</footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<EasyGouWebsite />);
