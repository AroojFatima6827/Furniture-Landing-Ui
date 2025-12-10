import Instagram from "../assets/Instagram.svg";
import Image1 from "../assets/Image 1.png";
import Image2 from "../assets/Image 2.png";
import Image3 from "../assets/Image 3.png";
import Image4 from "../assets/Image 4.png";

function SectionFour() {
  return (
    <>
      <div className="design-follow">
        <p>#design</p>
        <div className="follow-us">
          <img src={Instagram} alt="Instagram.svg" />
          <span className="insta-follow">Follow us on instagram</span>
        </div>
      </div>
      <div className="Imgs-box">
        <img src={Image1} alt="Image1.png" />
        <img src={Image2} alt="Image2.png" />
        <img src={Image3} alt="Image3.png" />
        <img src={Image4} alt="Image4.png" />
      </div>
    </>
  );
}

export default SectionFour;
