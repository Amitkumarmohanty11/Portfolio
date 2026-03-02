

// import { useState } from "react";
// import Lottie from "lottie-react";
// import successAnimation from "../assets/success.json";
// import Particles from "react-tsparticles";
// import { loadFull } from "tsparticles";
// import { FaLinkedin, FaGithub } from "react-icons/fa";
// import "./Contact.css";

// export default function Contact() {
//   const [success, setSuccess] = useState(false);
//   const [darkMode, setDarkMode] = useState(true);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const sendEmail = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await fetch("http://localhost:5010/send-email", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setSuccess(true);
//         setFormData({ name: "", email: "", message: "" });

//         setTimeout(() => setSuccess(false), 3000);
//       } else {
//         alert(data.message);
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       alert("Something went wrong!");
//     }
//   };

//   const particlesInit = async (main) => {
//     await loadFull(main);
//   };

//   return (
//     <section className={darkMode ? "contact dark" : "contact light"} id="contact">
      
//       <Particles
//         init={particlesInit}
//         options={{
//           particles: {
//             number: { value: 40 },
//             size: { value: 3 },
//             move: { enable: true, speed: 1 },
//             links: { enable: true },
//           },
//         }}
//         className="particles"
//       />

//       <div className="toggle" onClick={() => setDarkMode(!darkMode)}>
//         {darkMode ? "☀ Light" : "🌙 Dark"}
//       </div>

//       <div className="contact-container">
//         <div className="left">
//           <h2>Let's Work Together</h2>
//           <p>Frontend Developer | React | UI/UX Focused</p>

//           <div className="socials">
//             <a href="https://www.linkedin.com/in/amit-kumar-mohanty-881b48233/" target="_blank" rel="noreferrer">
//               <FaLinkedin />
//             </a>
//             <a href="https://github.com/Amitkumarmohanty11" target="_blank" rel="noreferrer">
//               <FaGithub />
//             </a>
//           </div>

//           <iframe
//             title="map"
//             src="https://www.google.com/maps/embed?pb=YOUR_MAP_LINK"
//             loading="lazy"
//           ></iframe>
//         </div>

//         <div className="right">
//           <form onSubmit={sendEmail}>
//             <input
//               type="text"
//               name="name"
//               placeholder="Your Name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//             />

//             <input
//               type="email"
//               name="email"
//               placeholder="Your Email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />

//             <textarea
//               name="message"
//               placeholder="Message"
//               value={formData.message}
//               onChange={handleChange}
//               required
//             />

//             <button type="submit">Send Message</button>
//           </form>

//           {success && (
//             <div className="lottie">
//               <Lottie
//                 animationData={successAnimation}
//                 loop={false}
//                 style={{ width: 120, height: 120 }}   // ✅ SMALL SIZE
//               />
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }




import { useState } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const [darkMode, setDarkMode] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5010/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Something went wrong!");
    }
  };

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <section className={darkMode ? "contact dark" : "contact light"} id="contact">
      
      <Particles
        init={particlesInit}
        options={{
          particles: {
            number: { value: 40 },
            size: { value: 3 },
            move: { enable: true, speed: 1 },
            links: { enable: true },
          },
        }}
        className="particles"
      />

      <div className="toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </div>

      <div className="contact-container">
        <div className="left">
          <h2>Let's Work Together</h2>
          <p>Frontend Developer | React | UI/UX Focused</p>

          <div className="socials">
            <a href="https://www.linkedin.com/in/amit-kumar-mohanty-881b48233/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://github.com/Amitkumarmohanty11" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
          </div>

          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=YOUR_MAP_LINK"
            loading="lazy"
          ></iframe>
        </div>

        <div className="right">
          <form onSubmit={sendEmail}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}