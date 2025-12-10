import React from "react";
import Btn from "../assets/Btn.png";
import HeroImg from "../assets/HeroImg.png";
import ArrowImg from "../assets/ArrowImg.png";

const HeroSection = () => {
  return (
    <>
      {/*Hero-Section*/}
      <main>
        <section>
          <div className="Hero-Section">
            <div className="Hero-content">
              <p className="Point1">(1)</p>
              <h1>We Love Minimalism.</h1>
              <p className="Design">INTERIOR DESIGN</p>
              <img src={Btn} alt="Btn.png" className="Button" />
            </div>
            <div className="hero-img">
              <img src={HeroImg} alt="Hero.png" className="Hero-img" />
            </div>
          </div>
          <div className="Arrow">
            <img src={ArrowImg} alt="Arrow.png" className="Arrow-img" />
          </div>
        </section>
      </main>
    </>
  );
};

export default HeroSection;
