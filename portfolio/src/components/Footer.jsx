import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from "react-icons/fa";
import "./Footer.css";

const Footer = ({ theme }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className={`footer ${theme}`}>
      <div className="footer-container">
        
        {/* Left Section */}
        <div className="footer-left">
          <h3>Amit Kumar Mohanty</h3>
          <p>Building modern web experiences with React & Node.js </p>
        </div>

        {/* Center Section */}
        <div className="footer-center">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Right Section */}
        <div className="footer-right">
          <a href="https://github.com/Amitkumarmohanty11" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/amit-kumar-mohanty-881b48233/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Amit Kumar Mohanty. All Rights Reserved.</p>

        <button className="scroll-top" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;