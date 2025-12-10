import DesignOne from "../assets/DesignOne.png";
import DesignTwo from "../assets/DesignTwo.png";
import DesignThree from "../assets/DesignThree.png";
import DesignFour from "../assets/DesignFour.png";

function SectionTwo() {
  return (
    <>
      <section>
        <div className="Desgined">
          <div className="design-For">
            <p>(3)</p>
            <h1>Designed for you</h1>
          </div>
          <div className="design-content">
            <p>
              We’ve designed and curated pieces that are a cut above your
              average home goods, because when you level up your everyday
              objects, you elevate your daily rituals. Let the magic happen.
            </p>
          </div>
        </div>
        <div className="design-images">
          <img src={DesignOne} alt="Design 1" className="small" />
          <img src={DesignThree} alt="Design 3" className="small" />
          <img src={DesignFour} alt="Design 4" className="large" />
          <img src={DesignTwo} alt="Design 2" className="large" />
        </div>
      </section>
    </>
  );
}

export default SectionTwo;
