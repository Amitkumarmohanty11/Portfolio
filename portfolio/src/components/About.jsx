// import "./About.css";
// import img from "../assets/amit.jpeg";

// function About() {
//   return (
//     <section id="about" className="about-section">
//       <div className="about-glass">

//         {/* LEFT SIDE - IMAGE */}
//         <div className="about-left">
//           <img
//             src={img}
//             alt="Amit Kumar"
//             className="about-img"
//           />
//         </div>

//         {/* RIGHT SIDE - TEXT */}
//         <div className="about-right">
//           <h2>About Me</h2>

//           <p>
//             Hello! I'm <strong>Amit Kumar Mohanty</strong>, a passionate 
//             Frontend Developer who loves building beautiful and responsive 
//             web applications using modern technologies like React.
//           </p>

//           <p>
//             I focus on clean UI design, smooth animations, and 
//             user-friendly experiences. My goal is to create websites 
//             that are not only functional but visually impressive.
//           </p>

//           <p>
//             I am constantly learning new technologies and improving 
//             my skills to stay updated with the latest trends 
//             in web development.
//           </p>

//           <button className="about-btn">Download CV</button>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default About;






import "./About.css";
import img from "../assets/amit.jpeg";
import cv from "../assets/amit-cv.pdf"; // ✅ Import CV file

function About() {

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = cv;
    link.download = "Amit_Kumar_Mohanty_CV.pdf"; // File name after download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="about-section">
      <div className="about-glass">

        {/* LEFT SIDE - IMAGE */}
        <div className="about-left">
          <img
            src={img}
            alt="Amit Kumar"
            className="about-img"
          />
        </div>

        {/* RIGHT SIDE - TEXT */}
        <div className="about-right">
          <h2>About Me</h2>

          <p>
            Hello! I'm <strong>Amit Kumar Mohanty</strong>, a passionate 
            Frontend Developer who loves building beautiful and responsive 
            web applications using modern technologies like React.
          </p>

          <p>
            I focus on clean UI design, smooth animations, and 
            user-friendly experiences. My goal is to create websites 
            that are not only functional but visually impressive.
          </p>

          <p>
            I am constantly learning new technologies and improving 
            my skills to stay updated with the latest trends 
            in web development.
          </p>

          <button className="about-btn" onClick={handleDownload}>
            Download CV
          </button>
        </div>

      </div>
    </section>
  );
}

export default About;