import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ActivityForm from "../components/ActivityForm";
import ActivityCard from "../components/ActivityCard";
import ProgressBar from "../components/ProgressBar";

export default function Dashboard() {
  const today = new Date();

  const [selectedDate, setSelectedDate] = useState(today);
  const [activitiesByDate, setActivitiesByDate] = useState({});

  const dateKey = selectedDate.toDateString();
  const activities = activitiesByDate[dateKey] || [];

  /* LOAD FROM LOCALSTORAGE */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("activitiesByDate"));
    if (saved) setActivitiesByDate(saved);
  }, []);

  /* SAVE TO LOCALSTORAGE */
  useEffect(() => {
    localStorage.setItem(
      "activitiesByDate",
      JSON.stringify(activitiesByDate)
    );
  }, [activitiesByDate]);

  /* ADD TASK */
  const addActivity = (name) => {
    const newTask = { id: Date.now(), name, completed: false };

    setActivitiesByDate({
      ...activitiesByDate,
      [dateKey]: [...activities, newTask],
    });
  };

  /* TOGGLE / DELETE TASK */
  const toggleActivity = (id, deleteMode = false) => {
    const updated = deleteMode
      ? activities.filter((a) => a.id !== id)
      : activities.map((a) =>
          a.id === id ? { ...a, completed: !a.completed } : a
        );

    setActivitiesByDate({
      ...activitiesByDate,
      [dateKey]: updated,
    });
  };

  /* EDIT TASK */
  const editTask = (id, newName) => {
    const updated = activities.map((a) =>
      a.id === id ? { ...a, name: newName } : a
    );

    setActivitiesByDate({
      ...activitiesByDate,
      [dateKey]: updated,
    });
  };

  /* PROGRESS */
  const completed = activities.filter((a) => a.completed).length;

  const progress = activities.length
    ? (completed / activities.length) * 100
    : 0;

  /* DATE NAVIGATION */
  const changeDay = (offset) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + offset);
    setSelectedDate(newDate);
  };

  /* 🔥 STREAK CALCULATION */
  const calculateStreak = () => {
    const dates = Object.keys(activitiesByDate).sort(
      (a, b) => new Date(b) - new Date(a)
    );

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    let checkDate = new Date();

    // CURRENT STREAK
    while (true) {
      const key = checkDate.toDateString();
      const dayTasks = activitiesByDate[key];

      if (
        dayTasks &&
        dayTasks.length > 0 &&
        dayTasks.every((t) => t.completed)
      ) {
        currentStreak++;
      } else {
        break;
      }

      checkDate.setDate(checkDate.getDate() - 1);
    }

    // LONGEST STREAK
    dates.forEach((date) => {
      const dayTasks = activitiesByDate[date];

      if (
        dayTasks &&
        dayTasks.length > 0 &&
        dayTasks.every((t) => t.completed)
      ) {
        tempStreak++;
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        tempStreak = 0;
      }
    });

    return { currentStreak, longestStreak };
  };

  const { currentStreak, longestStreak } = calculateStreak();

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1>Daily Tracker</h1>

      {/* DATE SWITCHER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <button className="button" onClick={() => changeDay(-1)}>
          ◀
        </button>

        <h3>{selectedDate.toDateString()}</h3>

        <button className="button" onClick={() => changeDay(1)}>
          ▶
        </button>
      </div>

      {/* 🔥 STREAK UI */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "15px",
        }}
      >
        <div>🔥 Streak: {currentStreak}</div>
        <div>🏆 Best: {longestStreak}</div>
      </div>

      <ProgressBar progress={progress} />

      <ActivityForm addActivity={addActivity} />

      {activities.length === 0 && (
        <p className="empty">No activities for this day</p>
      )}

      {activities.map((a) => (
        <ActivityCard
          key={a.id}
          activity={a}
          toggle={toggleActivity}
          editTask={editTask}
        />
      ))}
    </motion.div>
  );
}