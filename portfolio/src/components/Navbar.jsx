import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = (section) => {
    setMenuOpen(false);
    setActive(section);
  };

  // Detect active section while scrolling
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id");
        }
      });
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">Amit Kumar</div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        {["home", "about", "skills", "projects", "contact"].map((item) => (
          <li key={item}>
            <a
              href={`#${item}`}
              className={active === item ? "active-link" : ""}
              onClick={() => closeMenu(item)}
            >
              {item.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>

      <div
        className={menuOpen ? "hamburger active" : "hamburger"}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;