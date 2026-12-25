import { Link } from "react-router-dom";
import { ROUTES } from "../../../../routes";

function Cta() {
  return (
    <section id="hv2-download-cta" className="hv2-cta-1">
      <div className="hv2-reveal hv2-cta-2">
        <div className="hv2-blob-mask-1 hv2-cta-3" aria-hidden="true" />
        <div className="hv2-blob-mask-2 hv2-cta-4" aria-hidden="true" />
        <div className="hv2-cta-5">
          <p className="hv2-cta-6">
            Beauty Hub
          </p>
          <h2 className="hv2-font-sans hv2-cta-7">
            {" "}Book your salon{" "}
            <span className="hv2-marquee-4">
              easily
            </span>
          </h2>
          <p className="hv2-cta-8">
            {" "}Your next quiet hour, fresh colour, or restorative massage is waiting at a studio right down the street.{" "}
          </p>
          <div className="hv2-cta-9">
            <Link className="hv2-btn-outline-light hv2-cta-10" to={ROUTES.getTheApp}>
              {" "}Download the app{" "}
            </Link>
            <Link className="hv2-btn-coral hv2-cta-11" to={ROUTES.customerLogin}>
              {" "}Join now{" "}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cta;
