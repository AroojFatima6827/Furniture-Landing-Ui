import { useState } from "react";
import Facebook from "../assets/Facebook.svg";
import Instagram from "../assets/Instagram.svg";
import Linkdin from "../assets/Linkdin.svg";

function NavBar() {
  const [showIcons, setShowIcons] = useState(false);
  const togglenavbar = () => {
    setShowIcons(!showIcons);
  };
  return (
    <>
      {/*Header*/}
      <header>
        {/*Nav-Bar*/}
        <nav>
          <p className="Top-Heading">Make room for better living</p>
          <div className="Logo">
            <p>NICK RUSSEL</p>
            {!showIcons && (
              <i className="bar fa-solid fa-bars" onClick={togglenavbar}></i>
            )}
            {showIcons && (
              <i className="cross fa-solid fa-xmark" onClick={togglenavbar}></i>
            )}
          </div>
          {/* social-icons*/}
          <div className={`Icons ${showIcons ? "show" : ""}`}>
            <img src={Facebook} alt="Facebook" />
            <img src={Instagram} alt="Instagram" />
            <img src={Linkdin} alt="Linkedin" />
          </div>
        </nav>
      </header>
    </>
  );
}

export default NavBar;
