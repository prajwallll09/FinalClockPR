import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [mode, setMode] = useState("digital");

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const formattedTime = time.toLocaleTimeString("en-IN");
  const formattedDate = time.toLocaleDateString("en-IN");

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="card">
        <h1>Clock App</h1>

        <div className="toggle">
          <button onClick={() => setMode("digital")}>Digital</button>
          <button onClick={() => setMode("analog")}>Analog</button>
        </div>

        {mode === "digital" ? (
          <>
            <h2>{formattedTime}</h2>
            <p>{formattedDate}</p>
          </>
        ) : (
          <div className="analog-clock">

            {/* 🔵 12 Points (Dots instead of numbers) */}
            {[...Array(12)].map((_, i) => {
              const angle = (i + 1) * 30 - 90;

              return (
                <div
                  key={i}
                  className="dot"
                  style={{
                    transform: `rotate(${angle}deg) translate(100px)`
                  }}
                />
              );
            })}

            {/* Hour Hand */}
            <div
              className="hand hour"
              style={{
                transform: `rotate(${hours * 30 + minutes * 0.5}deg)`
              }}
            ></div>

            {/* Minute Hand */}
            <div
              className="hand minute"
              style={{
                transform: `rotate(${minutes * 6 + seconds * 0.1}deg)`
              }}
            ></div>

            {/* Second Hand */}
            <div
              className="hand second"
              style={{
                transform: `rotate(${seconds * 6}deg)`
              }}
            ></div>

            <div className="center-dot"></div>
          </div>
        )}

        <button onClick={() => setDarkMode(prev => !prev)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>
    </div>
  );
}

export default App;
