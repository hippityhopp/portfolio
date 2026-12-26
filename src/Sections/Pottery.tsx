import vases from "../assets/vases.svg";

function Pottery() {
  return (
    <>
      <div id="pottery" className="pottery">
        <h2>I make vases, not mugs.</h2>
        <p>
          I have been taking pottery classes since 2022. I love the ability to
          create something tangible with my hands. <br /> Clay is good practice
          for front-end work, you find out quickly when something is awkward to
          hold.
        </p>
        <div className="pottery-img-box">
          <img src={vases} className="pottery-img" alt="Pottery vases" />
        </div>
      </div>
      <div className="pottery-shelf" />
    </>
  );
}

export default Pottery;
