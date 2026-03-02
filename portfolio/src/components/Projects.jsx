
import { useState, useEffect } from "react";
import "./Projects.css";
import { FaTimes } from "react-icons/fa";

import profile from "../assets/profile.jpeg";
import dominos from "../assets/dominos.jpeg";
import flipkart from "../assets/flipkart.jpeg";
import netflix from "../assets/netflix.jpeg";
import event1 from "../assets/event1.jpeg";
import event2 from "../assets/event2.jpeg";

const projectData = [
  {
    id: 1,
    title: "React Portfolio",
    category: "React",
    image: profile,
    description: "Modern animated portfolio built with React + Vite."
  },
  {
    id: 2,
    title: "Dominos App",
    category: "Fullstack",
    image: dominos,
    description: "Fullstack MERN Food Delivery application."
  },
  {
    id: 3,
    title: "E-commerce App",
    category: "React",
    image: flipkart,
    description: "Fullstack MERN E-commerce application"
  },
  {
    id: 4,
    title: "Netflix",
    category: "React",
    image: netflix,
    description: "Netflix Clone built with React + Vite."
  },
  {
    id: 5,
    title: "Event Management",
    category: "Fullstack",
    images: [event1, event2],
    description: "Fullstack MERN Event Management System."
  }
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [visible, setVisible] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(0);

  /* Scroll animation */
  useEffect(() => {
    const onScroll = () => {
      const section = document.getElementById("projects");
      if (section && section.getBoundingClientRect().top < window.innerHeight - 100) {
        setVisible(true);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Auto Slide */
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % 2);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused]);

  /* Swipe Support */
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e, length) => {
    const diff = touchStartX - e.changedTouches[0].clientX;

    if (diff > 50) {
      setCurrentIndex((prev) => (prev + 1) % length);
    }

    if (diff < -50) {
      setCurrentIndex((prev) =>
        prev === 0 ? length - 1 : prev - 1
      );
    }
  };

  const filteredProjects =
    filter === "All"
      ? projectData
      : projectData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>

      <div className="filter-buttons">
        {["All", "React", "JS", "Fullstack"].map((btn) => (
          <button
            key={btn}
            onClick={() => setFilter(btn)}
            className={filter === btn ? "active-filter" : ""}
          >
            {btn}
          </button>
        ))}
      </div>

      <div className={`projects-grid ${visible ? "show" : ""}`}>
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">

            <div className="gradient-border"></div>

            {project.images ? (
              <div
                className="slider"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={(e) => handleTouchEnd(e, project.images.length)}
              >
                <div
                  className="slider-track"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {project.images.map((img, i) => (
                    <img key={i} src={img} alt="" />
                  ))}
                </div>

                <div className="dots">
                  {project.images.map((_, i) => (
                    <span
                      key={i}
                      className={i === currentIndex ? "dot active-dot" : "dot"}
                      onClick={() => setCurrentIndex(i)}
                    ></span>
                  ))}
                </div>
              </div>
            ) : (
              <img src={project.image} alt={project.title} />
            )}

            <div className="overlay">
              <h3>{project.title}</h3>
              <button onClick={() => setSelectedProject(project)}>
                Preview
              </button>
            </div>

          </div>
        ))}
      </div>

      {selectedProject && (
        <div className="modal">
          <div className="modal-content">
            <FaTimes
              className="close-icon"
              onClick={() => setSelectedProject(null)}
            />

            {selectedProject.images ? (
              <img
                src={selectedProject.images[currentIndex]}
                alt=""
              />
            ) : (
              <img src={selectedProject.image} alt="" />
            )}

            <h3>{selectedProject.title}</h3>
            <p>{selectedProject.description}</p>
          </div>
        </div>
      )}
    </section>
  );
}