import { useState } from "react";
import { motion } from "framer-motion";

export default function ActivityForm({ addActivity }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addActivity(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter an activity..."
      />

      <motion.button
        whileTap={{ scale: 0.9 }}
        className="button"
      >
        Add
      </motion.button>
    </form>
  );
}