import BtnTalk from '../assets/BtnTalk.png'
import Facebook from "../assets/Facebook.svg";
import Instagram from "../assets/Instagram.svg";
import Linkdin from "../assets/Linkdin.svg";


function Footer() {
  return (
    <>
     <footer className="footer">
      {/* Left Section */}
      <div className="footer-left">
        <h2 className="footer-name">Nick Russel</h2>
        <div className="footer-icons">
          <img src={Instagram} alt="Instagram" />
          <img src={Facebook} alt="Facebook" />
          <img src={Linkdin} alt="LinkedIn" />
        </div>
        <p className="footer-copy">
          © Nick Russel – 2023 – All Rights Reserved
        </p>
      </div>

      {/* Right Section */}
      <div className="footer-right">
        <p className="footer-text">Ready to get started?</p>
        <img src={BtnTalk} alt="Let's Talk" className="footer-btn" />
      </div>
    </footer>
    </>
  )
}

export default Footer
