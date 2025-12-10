import ArrivalsImgOne from "../assets/ArrivalsImgOne.png";
import ArrivalsImgTwo from "../assets/ArrivalsImgTwo.png";

function SectionOne() {
  return (
    <>
      <section>
        <div className="New-Arrivals">
          <div className="New-Arrivals-Content">
            <p className="point2">(2)</p>
            <h1>New Arrivals</h1>
            <p className="content">
              We’ve designed and curated pieces that are a cut above your
              average home goods, because when you level up your everyday
              objects, you elevate your daily rituals.
            </p>
            <p className="view">VIEW ALL</p>
          </div>
          <div className="Arrivals-Imgs">
            <img src={ArrivalsImgOne} alt="" />
            <img src={ArrivalsImgTwo} alt="" />
          </div>
        </div>
      </section>
    </>
  );
}

export default SectionOne;
