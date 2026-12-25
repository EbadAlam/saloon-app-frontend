import Carousel from "../../../../components/Carousel/CarouselNew";

function Featured({ stores }) {
  return (
    <section id="hv2-salons" className="hv2-featured-1">
      <div className="hv2-featured-2">
        <div className="hv2-reveal hv2-featured-3">
          <div>
            <p className="hv2-categories-3">
              Top Picks
            </p>
            <h2 className="hv2-font-sans hv2-categories-4">
              {" "}Best salons for you{" "}
            </h2>
          </div>
        </div>
      </div>
      <div>
        <Carousel stores={stores} />
      </div>
    </section>
  );
}

export default Featured;