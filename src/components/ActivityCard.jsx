import { motion, useMotionValue, useTransform } from "framer-motion";

export default function ActivityCard({ activity, toggle }) {
  const x = useMotionValue(0);

  // background color while dragging
  const bg = useTransform(
    x,
    [0, 150],
    ["rgba(255,255,255,0.2)", "rgba(239,68,68,0.8)"]
  );

  const handleDragEnd = () => {
    if (x.get() > 120) {
      toggle(activity.id, true); // delete mode
    }
  };

  return (
    <motion.div
      className="card"
      style={{ x, background: bg }}
      drag="x"
      dragConstraints={{ left: 0, right: 200 }}
      onDragEnd={handleDragEnd}
      whileTap={{ scale: 0.98 }}
      onClick={() => toggle(activity.id)}
    >
      <input
        type="checkbox"
        checked={activity.completed}
        readOnly
        style={{ pointerEvents: "none" }}
      />

      <span
        style={{
          marginLeft: "12px",
          textDecoration: activity.completed ? "line-through" : "none",
        }}
      >
        {activity.name}
      </span>
    </motion.div>
  );
}