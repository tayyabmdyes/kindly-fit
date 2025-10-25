import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      className="page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>About Kindly.fit</h1>
      <p className="page-intro">
        Kindly.fit was born out of one simple truth — sometimes people need help hearing what’s hard to say.
      </p>

      <p>
        Whether it’s a friend struggling with body odour, a colleague who needs a hygiene reminder, or a loved one who’s
        too embarrassed to ask for advice — our empathy-trained team helps deliver those messages kindly, privately, and
        without awkwardness.
      </p>

      <h2>Our Philosophy</h2>
      <p>
        Every message is crafted with care. Our team reviews, rephrases, and delivers it in the gentlest possible way.
        No judgment. No shame. Just a small act of compassion disguised as communication.
      </p>

      <h2>Our Mission</h2>
      <p>
        We exist to make empathy easy. Communication about personal care doesn’t have to be cruel — and we’re here to
        prove it.
      </p>

      <div className="page-quote">
        “Empathy is not about what you say — it’s about how you make someone feel safe while saying it.”
      </div>
    </motion.div>
  );
}
