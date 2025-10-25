import React from "react";
import { motion } from "framer-motion";

export default function Terms() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Terms of Service</h1>
      <p className="page-intro">
        By using Kindly.fit, you’re agreeing to treat others — and their privacy — with respect.
      </p>

      <h2>Our Commitment</h2>
      <p>
        We promise to deliver every message with sensitivity and care. We are a human-led platform — no AI bots, no
        automated shaming.
      </p>

      <h2>Your Responsibility</h2>
      <p>
        Messages should be compassionate and well-intentioned. Kindly.fit reserves the right to refuse or rewrite any
        submission that could cause harm.
      </p>

      <h2>Refunds & Cancellations</h2>
      <p>
        Since delivery involves human review and effort, refunds are only issued if your message hasn’t been processed.
        Contact us at support@kindly.fit within 24 hours of payment for assistance.
      </p>

      <div className="page-quote">
        “Kindness isn’t a transaction — it’s a responsibility.”
      </div>
    </motion.div>
  );
}
