import React from "react";
import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Privacy Policy</h1>
      <p className="page-intro">
        At Kindly.fit, privacy isn’t a checkbox — it’s the foundation of our work. Every message you send through us
        stays private, reviewed only by our trained empathy team.
      </p>

      <h2>What We Collect</h2>
      <p>
        We collect only what’s needed to deliver your message — the recipient’s name, contact information, and your
        message content. Nothing more.
      </p>

      <h2>How We Use It</h2>
      <p>
        Your data is used solely to deliver the message you’ve approved. We never share, sell, or store messages beyond
        what’s needed for operational delivery.
      </p>

      <h2>Your Rights</h2>
      <p>
        You can request deletion of your data anytime. Kindly.fit is built on respect, not reach — we don’t track or
        advertise.
      </p>

      <div className="page-quote">
        “What’s private stays private — even from us.”
      </div>
    </motion.div>
  );
}
