import { useEffect, useState } from "react";
const PAGE_INFO = {
  Dashboard: {
    icon: "📊",
    subtitle: "Your parking operation at a glance",
    tag: "OVERVIEW"
  },
  "Parking Slots": {
    icon: "🅿️",
    subtitle: "Monitor every parking space in real time",
    tag: "LIVE SLOTS"
  },
  Vehicles: {
    icon: "🚗",
    subtitle: "Manage vehicle entry, exit and billing",
    tag: "VEHICLE LOG"
  }
};
function getGreeting(hour) {
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}
function Header({ page }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const info = PAGE_INFO[page] || { icon: "🅿️", subtitle: "", tag: "" };
  const time = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  const date = now.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  return (
    <header className="header">
      <div className="header-left">
        <span className="header-icon">{info.icon}</span>
        <div>
          <p className="eyebrow">
            SMART PARKING <span className="crumb-sep">/</span> {info.tag}
          </p>
          <h1>{page}</h1>
          <p className="header-subtitle">
            {getGreeting(now.getHours())}, Admin · {info.subtitle}
          </p>
        </div>
      </div>
      <div className="header-right">
        <div className="live-clock">
          <strong>{time}</strong>
          <small>{date}</small>
        </div>
        <span className="online">
          <span className="status-dot"></span>
          System Online
        </span>
      </div>
    </header>
  );
}

export default Header;