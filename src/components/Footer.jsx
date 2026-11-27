import { useState } from "react";
import "./footer.css";
import { Link } from "react-router-dom";

function Footer() {
  const [agePopupOpen, setAgePopupOpen ] = useState(false);
  return (
    <footer className="custom-footer">

      {/* Top Bar */}
      <div className="footer-top-bar">
        <h3>24X7 Support</h3>
      </div>

      {/* Footer Body */}
      <div className="footer-body">

        {/* Links */}
        <div className="footer-links">

          <Link to="/">FAQ</Link>

          <span>•</span>

          <Link to="/">Rules</Link>

          <span>•</span>

          <Link to="/">Terms and Conditions</Link>

          <span>•</span>

          <Link to="/">Responsible Gaming</Link>

        </div>

        {/* Security Section */}
        <div className="footer-security">

          {/* SSL */}
          <div className="ssl-box">

            <img
              src="/ssl.png"
              alt="Secure SSL"
            />

            <div className="ssl-text">
              <strong>100% SAFE</strong>

              <p>
                Protected connection and encrypted data
              </p>
            </div>

          </div>

          {/* Certification Icons */}
          <div className="certification-icons">

            <img
              src="https://wver.sprintstaticdata.com/v239/static/front/img/18plus.png"
              alt="18+"
              onClick={() => setAgePopupOpen(true)}
            />

            <img
              src="https://wver.sprintstaticdata.com/v239/static/front/img/gamecare.png"
              alt="GameCare"
            />

            <img
              src="https://wver.sprintstaticdata.com/v239/static/front/img/gt.png"
              alt="GT"
            />

          </div>

        </div>

        {/* Divider */}
        <hr />

        {/* Copyright */}
        <p className="copyright">
          © Copyright 2026. All Rights Reserved.
        </p>

      </div>

      {agePopupOpen && (
        <div
          className="age-popup-overlay"
          onClick={() => setAgePopupOpen(false)}
        >
          <div
            className="age-popup"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              className="age-popup-close"
              onClick={() => setAgePopupOpen(false)}
            >
              ×
            </button>

            {/* CONTENT */}
            <div className="age-popup-content">

              <div className="age-popup-icon">
                <img
                  src="https://wver.sprintstaticdata.com/v239/static/front/img/18plus.png"
                  alt="18+"
                />
              </div>

              <h3>Over 18s only</h3>

              <p>
                It is an offence for anyone under the age of 18 to open
                an account or to gamble on. We take its age-verification
                responsibilities very seriously. We carry out
                age-verification checks on all customers who use payment
                mechanisms which are available to under 18s and
                additionally perform random age-verification checks on
                customers using other forms of funding mechanisms.
                We may ask for information to verify your age and could
                restrict or suspend your account until your age is
                confirmed.
              </p>

              <p>
                PLEASE NOTE THAT ANYONE UNDER THE AGE OF 18 YEARS OLD
                FOUND TO BE USING THIS SITE WILL HAVE ANY WINNINGS
                FORFEITED AND MAY ALSO BE REPORTED TO THE POLICE.
              </p>

              <h4>Filtering systems</h4>

              <p>
                We advise and encourage its customers to prevent minors
                from accessing gambling websites.
              </p>

              <p>
                Filtering solutions allow parents to regulate access to the internet, based on chosen criteria. Parents can use filters to prevent their children from accessing, amongst other things, gambling websites. Because our pages are 'labelled', filtering solutions being used to prevent gambling access are able to detect our site content, and block our pages. If you share your computer with friends or family who are under the legal age to register or bet with our site, please consider parental filtering solutions such as:

              </p>
              <p>
                Net Nanny™{" "}
                <a
                  href="https://www.netnanny.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.netnanny.com
                </a>
              </p>

              <p>
                CyberPatrol{" "}
                <a
                  href="https://www.cyberpatrol.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.cyberpatrol.com
                </a>
              </p>

            </div>
          </div>
        </div>
      )}

    </footer>
  );
}

export default Footer;