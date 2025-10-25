import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Package, Info } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { getCountryCallingCode, getExampleNumber, AsYouType } from "libphonenumber-js";
import examples from "libphonenumber-js/examples.mobile.json";

export default function Home() {
  const [tier, setTier] = useState(99);
  const [hoveredTier, setHoveredTier] = useState(null);
  const [form, setForm] = useState({
    recipientName: "",
    recipientContact: "",
    message: "",
    notifyResponse: false,
    responseName: "",
    responseContact: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const tiers = [
    {
      price: 99,
      title: "WhatsApp Message",
      icon: <Mail size={20} />,
      details:
        "A gentle, anonymous WhatsApp message crafted by our empathy team about oral or body hygiene.",
    },
    {
      price: 249,
      title: "Message + Expert Call",
      icon: <Phone size={20} />,
      details:
        "An empathy-trained caller delivers your message and offers simple, practical guidance.",
    },
    {
      price: 799,
      title: "Call + Care Package",
      icon: <Package size={20} />,
      details:
        "Includes a call plus a discreet care package delivered to the recipient’s address.",
    },
  ];

  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  }

  function mockPay() {
    alert(`Mock payment of ₹${tier} successful — queued for manual handling.`);
    setSubmitted(true);
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };

  if (submitted) {
    return (
      <motion.div
        className="page page-centered"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2>Thank you for choosing kindness.</h2>
        <p>Your message is queued for delivery by our team.</p>
        <div style={{ height: 20 }} />
        <button className="btn" onClick={() => (window.location.href = "/")}>
          Back to home
        </button>
      </motion.div>
    );
  }

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-app">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="brand-signature">kindly,</h1>
            <h1>Say it kindly — without awkwardness.</h1>
            <p className="subtitle">
              Send a private, paid message about oral hygiene or body odour. We deliver it with
              empathy.
            </p>
            <button
              className="btn hero-cta"
              onClick={() =>
                document.getElementById("compose-panel")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Write a kind message
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="flow">
        <h2 className="flow-title">How it works</h2>
        <div className="flow-steps">
          <motion.div
            className="flow-step"
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.25 }}
          >
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Write</h3>
              <p>Compose a caring, private message — be kind, not awkward.</p>
            </div>
          </motion.div>

          <motion.div
            className="flow-step"
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.25 }}
          >
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Choose & Pay</h3>
              <p>Select your tier — payment confirms intent and funds our team.</p>
            </div>
          </motion.div>

          <motion.div
            className="flow-step"
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.25 }}
          >
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>We Deliver</h3>
              <p>Your message (or package) is delivered privately and with empathy.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MESSAGE COMPOSE PANEL */}
      <div id="compose-panel" className="unified-panel">
        <div className="postcard">
          <div className="postcard-row">
            <div className="postcard-col">
              <label>Recipient name</label>
              <input
                name="recipientName"
                value={form.recipientName}
                onChange={change}
                placeholder="e.g. Ayesha"
              />
            </div>

            <div className="postcard-col">
              <label>Recipient WhatsApp or email</label>
              <PhoneInput
                country={"in"}
                value={form.recipientContact}
                onChange={(phone, countryData) => {
                  const countryCode = countryData.countryCode?.toUpperCase();
                  const example = getExampleNumber(countryCode, examples);
                  const exampleDigits = example
                    ? example.number.replace(/\D/g, "").slice(getCountryCallingCode(countryCode).length)
                    : "##########";

                  const formatted = new AsYouType(countryCode).input(phone);
                  setForm((prev) => ({
                    ...prev,
                    recipientContact: formatted,
                    placeholderDigits: exampleDigits,
                  }));
                }}
                inputProps={{
                  name: "recipientContact",
                  required: true,
                }}
                enableSearch={true}
                placeholder={
                  form.placeholderDigits
                    ? form.placeholderDigits.split("").join(" ")
                    : "Enter WhatsApp number"
                }
                containerStyle={{ width: "100%" }}
                inputStyle={{
                  width: "100%",
                  height: "44px",
                  borderRadius: "10px",
                  border: "1.5px solid #e3e8f1",
                  paddingLeft: "60px",
                  fontSize: "15px",
                  letterSpacing: "2px",
                }}
                buttonStyle={{
                  border: "none",
                  background: "#f7f9fc",
                  borderRadius: "10px 0 0 10px",
                }}
              />
            </div>
          </div>

          <label className="postcard-label">Message</label>
          <textarea
            className="postcard-message"
            name="message"
            value={form.message}
            onChange={change}
            placeholder="Write your kind message..."
          />

          <div className="check">
            <input
              type="checkbox"
              name="notifyResponse"
              checked={form.notifyResponse}
              onChange={change}
            />
            <span>Notify me when they acknowledge (optional)</span>
          </div>

          {form.notifyResponse && (
            <div className="postcard-row" style={{ marginTop: 12 }}>
              <div className="postcard-col">
                <label>Your name for acknowledgement</label>
                <input
                  name="responseName"
                  value={form.responseName || ""}
                  onChange={change}
                  placeholder="e.g. Samira"
                  style={{
                    width: "100%",
                    height: "44px",
                    borderRadius: "10px",
                    border: "1.5px solid #e3e8f1",
                    padding: "0 12px",
                    fontSize: "15px",
                  }}
                />
              </div>

              <div className="postcard-col">
                <label>Your contact for acknowledgement</label>
                <PhoneInput
                  country={"in"}
                  value={form.responseContact}
                  onChange={(phone, countryData) => {
                    const countryCode = countryData.countryCode?.toUpperCase();
                    const example = getExampleNumber(countryCode, examples);
                    const exampleDigits = example
                      ? example.number.replace(/\D/g, "").slice(getCountryCallingCode(countryCode).length)
                      : "##########";

                    const formatted = new AsYouType(countryCode).input(phone);
                    setForm((prev) => ({
                      ...prev,
                      responseContact: formatted,
                      responsePlaceholderDigits: exampleDigits,
                    }));
                  }}
                  inputProps={{
                    name: "responseContact",
                    required: false,
                  }}
                  enableSearch={true}
                  placeholder={
                    form.responsePlaceholderDigits
                      ? form.responsePlaceholderDigits.split("").join(" ")
                      : "Enter WhatsApp number"
                  }
                  containerStyle={{ width: "100%" }}
                  inputStyle={{
                    width: "100%",
                    height: "44px",
                    borderRadius: "10px",
                    border: "1.5px solid #e3e8f1",
                    paddingLeft: "60px",
                    fontSize: "15px",
                    letterSpacing: "2px",
                  }}
                  buttonStyle={{
                    border: "none",
                    background: "#f7f9fc",
                    borderRadius: "10px 0 0 10px",
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <h3 className="tier-heading">Choose a tier</h3>

        <div className="tier-select">
          {tiers.map((t) => (
            <div
              key={t.price}
              className={`tier-btn ${tier === t.price ? "active" : ""}`}
              onClick={() => setTier(t.price)}
              onMouseEnter={() => setHoveredTier(t.price)}
              onMouseLeave={() => setHoveredTier(null)}
            >
              <div className="tier-icon">{t.icon}</div>
              <div className="tier-meta">
                <div className="tier-title">{t.title}</div>
                <div className="tier-price">₹{t.price}</div>
              </div>

              <div className={`tier-info ${hoveredTier === t.price ? "show" : ""}`}>
                <Info size={14} />
                <span>{t.details}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="trust-strip">
          Privacy-first • Empathy-trained team • Human delivery
        </div>

        <div className="form-buttons">
          <button
            className="btn"
            onClick={mockPay}
            disabled={!form.message || !form.recipientContact}
          >
            Deliver Kindly
          </button>
          <button
            className="btn ghost"
            onClick={() =>
              setForm({
                recipientName: "",
                recipientContact: "",
                message: "",
                notifyResponse: false,
                responseName: "",
                responseContact: "",
              })
            }
          >
            Clear
          </button>
        </div>

        <div className="privacy-note">
          Your identity remains confidential. Only our empathy team sees your details.
        </div>
      </div> 
      {/* closes unified-panel */}

    </>
  );
}
