
import "./Home.css";
import { FaFacebook, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import img from "../assets/amit.jpeg";

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="glass-container">

        {/* LEFT SIDE */}
        <div className="home-left">
          <h3 className="intro-text">Hello, It's Me</h3>
          <h1 className="name">Amit Kumar Mohanty</h1>

          <h3 className="role-line">
            And I'm a
            <span className="typing-text">Frontend Developer</span>
          </h3>

          <p>
            I create responsive, modern and user-friendly web applications 
            using React and modern frontend technologies. 
            I love building clean UI with smooth animations.
          </p>

          {/* Social Icons */}
          <div className="social-icons">
            <a
              href="https://www.facebook.com/amit.kumar.353325"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebook />
            </a>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp />
            </a>

            <a
              href="https://www.linkedin.com/in/amit-kumar-mohanty-881b48233/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="home-right">
          <img
            src={img}
            alt="Amit Kumar Mohanty"
            className="profile-img"
          />
        </div>

      </div>
    </section>
  );
}

export default Home;