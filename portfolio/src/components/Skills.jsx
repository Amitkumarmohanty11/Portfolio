import { useEffect, useRef, useState } from "react";
import "./Skills.css";

function Skills() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const techSkills = [
    { name: "HTML", percent: 90 },
    { name: "CSS", percent: 80 },
    { name: "JavaScript", percent: 85 },
    { name: "React", percent: 75 }
  ];

  const profSkills = [
    { name: "Creativity", percent: 90 },
    { name: "Communication", percent: 65 },
    { name: "Problem Solving", percent: 75 },
    { name: "Teamwork", percent: 85 }
  ];

  // Scroll Trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);
  }, []);

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      <h2>
        My <span>Skills</span>
      </h2>

      <div className="skills-container">

        {/* TECHNICAL */}
        <div className="glass-card">
          <h3>Technical Skills</h3>

          {techSkills.map((skill, index) => (
            <ProgressBar
              key={index}
              name={skill.name}
              percent={skill.percent}
              visible={visible}
            />
          ))}
        </div>

        {/* PROFESSIONAL */}
        <div className="glass-card">
          <h3>Professional Skills</h3>

          <div className="circle-grid">
            {profSkills.map((skill, index) => (
              <CircleProgress
                key={index}
                percent={skill.percent}
                name={skill.name}
                visible={visible}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ================= PROGRESS BAR ================= */

function ProgressBar({ name, percent, visible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (visible) {
      let start = 0;
      const interval = setInterval(() => {
        start += 1;
        if (start >= percent) {
          start = percent;
          clearInterval(interval);
        }
        setCount(start);
      }, 20);
    }
  }, [visible, percent]);

  return (
    <div className="skill-bar">
      <span>{name}</span>
      <div className="progress">
        <div
          className="progress-fill"
          style={{ width: visible ? `${percent}%` : "0%" }}
        >
          <span className="percent">{count}%</span>
        </div>
      </div>
    </div>
  );
}

/* ================= CIRCLE SVG ================= */

function CircleProgress({ percent, name, visible }) {
  const radius = 50;
  const stroke = 8;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (visible ? percent / 100 * circumference : circumference);

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (visible) {
      let start = 0;
      const interval = setInterval(() => {
        start += 1;
        if (start >= percent) {
          start = percent;
          clearInterval(interval);
        }
        setCount(start);
      }, 20);
    }
  }, [visible, percent]);

  return (
    <div className="circle-box">
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#1a1a1a"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="#00f7ff"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + " " + circumference}
          style={{ strokeDashoffset, transition: "1.5s ease" }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>

      <div className="circle-text">{count}%</div>
      <p>{name}</p>
    </div>
  );
}

export default Skills;