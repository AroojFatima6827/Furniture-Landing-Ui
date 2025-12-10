
import PerviousImg from "../assets/PerviousImg.svg";
import NextImg from "../assets/NextImg.svg";
import FurnitureImgOne from "../assets/FurnitureImgOne.jpg";
import FurnitureImgTwo from "../assets/FurnitureImgTwo.jpg";
import FurnitureImgThree from "../assets/FurnitureImgThree.jpg";
import { useState } from "react";

function SectionThree() {
  const imgs = [FurnitureImgOne, FurnitureImgTwo, FurnitureImgThree];
  const [update, setUpdate] = useState(0);

  const handleNext = () => {
    setUpdate((prev) => (prev + 1) % imgs.length);
  };

  const handlePrev = () => {
    setUpdate((prev) => (prev - 1 + imgs.length) % imgs.length);
  };

  return (
    <section className="Backgroung-Img">
      <div className="inner-img">
        <p className="heading-text">We design your home</p>

        {/* Furniture Image */}
        <img
          src={imgs[update]}
          alt="Furniture Design"
          className="FurnitureImg"
        />
      </div>

      {/* Navigation Arrows */}
      <div className="updateimg">
        <img
          src={PerviousImg}
          alt="Previous"
          onClick={handlePrev}
          className="arrow"
        />
        <img src={NextImg} alt="Next" onClick={handleNext} className="arrow" />
      </div>
    </section>
  );
}

export default SectionThree;
