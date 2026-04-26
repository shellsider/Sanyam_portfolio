import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Contact Info</h4>
            <p>Gurugram, Haryana – 122001</p>
            <p>+91 9311750486</p>
            <p>ganotrasanyam@gmail.com</p>
            <h4>LinkedIn</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/sanyam-ganotra-2712b4233/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                sanyam-ganotra-2712b4233
              </a>
            </p>
            <h4>Instagram</h4>
            <p>
              <a
                href="https://www.instagram.com/sanyamg__/?hl=en"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                sanyamg__
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://www.linkedin.com/in/sanyam-ganotra-2712b4233/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/sanyamg__/?hl=en"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>SANYAM GANOTRA</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
