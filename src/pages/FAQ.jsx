import React from "react";
import { motion } from "framer-motion";

export default function FAQ() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>Frequently Asked Questions</h1>
      <p className="page-intro">
        Here’s everything you might want to know before sending a message with us.
      </p>

      <h2>1. Who delivers the messages?</h2>
      <p>
        Every message is reviewed and delivered by our trained empathy team — real people who ensure tone and language
        remain kind and appropriate.
      </p>

      <h2>2. Is it really anonymous?</h2>
      <p>
        Yes. We protect your identity completely. Recipients never see your name or contact unless you choose to include
        it.
      </p>

      <h2>3. What if I make a mistake in my message?</h2>
      <p>
        You can edit or cancel your message before it’s queued for delivery. After that, our team takes over to ensure
        it’s communicated perfectly.
      </p>

      <h2>4. What if someone abuses this service?</h2>
      <p>
        We have strict filters and human moderators. Messages that show malice, bullying, or harm are immediately
        rejected.
      </p>

      <h2>5. How long does it take to deliver?</h2>
      <p>
        Usually within 24 hours — depending on the tier you select. Care Packages may take 3–5 days for physical
        delivery.
      </p>

      <div className="page-quote">
        “The goal isn’t to call someone out — it’s to call them in, kindly.”
      </div>
    </motion.div>
  );
}
