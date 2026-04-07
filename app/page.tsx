"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const days: number[] = Array.from({ length: 30 }, (_, i) => i + 1);

  const [start, setStart] = useState<number | null>(null);
  const [end, setEnd] = useState<number | null>(null);
  const [note, setNote] = useState<string>("");

  const today = new Date().getDate();

  useEffect(() => {
    const saved = localStorage.getItem("note");
    if (saved) setNote(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("note", note);
  }, [note]);

  const handleClick = (day: number) => {
    if (!start) setStart(day);
    else if (!end) setEnd(day);
    else {
      setStart(day);
      setEnd(null);
    }
  };

  return (
    <div className="container">

      {/* CLEAN HEADER */}
      <div className="header">
        <span className="logo">Calendar</span>
      </div>

      {/* IMAGE */}
      <div className="image">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
          alt="calendar"
        />
      </div>

      {/* RIGHT */}
      <div className="right">
        <h2 className="month">April 2026</h2>

        {/* DAYS */}
        <div className="days">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* GRID */}
        <div className="grid">
          {days.map((day: number) => (
            <div
              key={day}
              onClick={() => handleClick(day)}
              className={
                day === today
                  ? "today"
                  : day === start
                  ? "selected"
                  : day === end
                  ? "end"
                  : start !== null &&
                    end !== null &&
                    day > start &&
                    day < end
                  ? "range"
                  : "normal"
              }
            >
              {day}
            </div>
          ))}
        </div>

        {/* NOTES */}
        <textarea
          placeholder="Add notes for your selected dates..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      {/* STYLES */}
      <style jsx>{`
        .container {
          display: flex;
          height: 100vh;
          background: radial-gradient(circle at top, #1a1a1a, #0d0d0d);
          color: white;
          font-family: "Segoe UI", sans-serif;
        }

        .header {
          position: absolute;
          top: 15px;
          left: 50%;
          transform: translateX(-50%);
        }

        .logo {
          font-size: 20px;
          font-weight: 600;
          letter-spacing: 1px;
          color: #e5e5e5;
        }

        .image {
          width: 45%;
        }

        .image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .right {
          width: 55%;
          padding: 30px;
          backdrop-filter: blur(12px);
          background: rgba(255, 255, 255, 0.04);
          border-left: 1px solid rgba(255, 255, 255, 0.08);
        }

        .month {
          margin-bottom: 20px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .days {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          margin-bottom: 12px;
          color: #888;
          font-size: 13px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 10px;
        }

        .grid div {
          padding: 14px;
          text-align: center;
          border-radius: 12px;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.05);
          transition: all 0.25s ease;
        }

        .grid div:hover {
          transform: scale(1.08);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
        }

        .today {
          border: 2px solid #facc15;
        }

        .selected {
          background: #22c55e !important;
        }

        .end {
          background: #ef4444 !important;
        }

        .range {
          background: #3b82f6 !important;
        }

        textarea {
          width: 100%;
          margin-top: 25px;
          height: 110px;
          border-radius: 12px;
          padding: 12px;
          border: none;
          outline: none;
          background: rgba(255, 255, 255, 0.06);
          color: white;
        }

        textarea::placeholder {
          color: #888;
        }

        @media (max-width: 768px) {
          .container {
            flex-direction: column;
          }

          .image {
            width: 100%;
            height: 40vh;
          }

          .right {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}