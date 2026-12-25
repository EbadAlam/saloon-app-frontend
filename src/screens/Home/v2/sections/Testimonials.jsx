import StarRating from "../../../../components/StarRating/StarRating";
import DummyImage from "../../../../components/DummyImage/DummyImage";

function Testimonials({ reviews }) {
  if (!reviews?.length) return null;

  return (
    <section className="hv2-ambient-section hv2-testimonials-1">
      <div className="hv2-section-cursor-glow" aria-hidden="true" />
      <div className="hv2-side-decor-layer" aria-hidden="true">
        <div className="hv2-side-decor-item" style={{top: "3%", left: "5%"}} data-decor-depth="0.5">
          <div className="hv2-side-decor-float hv2-decor-anim-a">
            <div className="hv2-side-decor-orb hv2-testimonials-2" style={{background: "var(--hv2-color-gold)"}} />
          </div>
        </div>
        <div className="hv2-side-decor-item" style={{top: "4%", right: "6%"}} data-decor-depth="0.5">
          <div className="hv2-side-decor-float hv2-decor-anim-b">
            <div className="hv2-side-decor-orb hv2-testimonials-2" style={{background: "var(--hv2-color-rose)"}} />
          </div>
        </div>
        <div className="hv2-side-decor-item" style={{top: "7%", left: "11%"}} data-decor-depth="1.05">
          <div className="hv2-side-decor-float hv2-decor-anim-c hv2-side-decor-icon hv2-tone-rose">
            <svg width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="16" cy="16" r="2.6" />
              <path d="M16 13.4C14 8.5 14 5.5 16 5.5s2 3 0 7.9Z" />
              <path d="M16 18.6c2 4.9 2 7.9 0 7.9s-2-3 0-7.9Z" />
              <path d="M13.4 16C8.5 14 5.5 14 5.5 16s3 2 7.9 0Z" />
              <path d="M18.6 16c4.9-2 7.9-2 7.9 0s-3 2-7.9 0Z" />
              <path d="M14.2 14.2c-4.4-2.8-6.4-4.8-5-6.2s3.4.6 6.2 5Z" />
              <path d="M17.8 17.8c4.4 2.8 6.4 4.8 5 6.2s-3.4-.6-6.2-5Z" />
            </svg>
          </div>
        </div>
        <div className="hv2-side-decor-item" style={{top: "6%", right: "12%"}} data-decor-depth="1.1">
          <div className="hv2-side-decor-float hv2-decor-anim-a hv2-side-decor-icon">
            <svg width="38" height="38" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="16" cy="12" rx="7.5" ry="9" />
              <ellipse cx="16" cy="12" rx="5" ry="6.2" opacity="0.6" />
              <path d="M14.2 21h3.6l-.8 7a1 1 0 0 1-2 0l-.8-7Z" />
              <path d="M13.5 9.5l2-2" />
            </svg>
          </div>
        </div>
        <div className="hv2-side-decor-item" style={{top: "13%", left: "20%"}} data-decor-depth="0.9">
          <div className="hv2-side-decor-float hv2-decor-anim-spin hv2-side-decor-icon hv2-tone-gold">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2L12 2.5Z" />
            </svg>
          </div>
        </div>
        <div className="hv2-side-decor-item" style={{top: "12%", right: "21%"}} data-decor-depth="0.9">
          <div className="hv2-side-decor-float hv2-decor-anim-b hv2-side-decor-icon hv2-tone-rose">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2L12 2.5Z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="hv2-howitworks-4">
        <div className="hv2-reveal hv2-howitworks-5">
          <p className="hv2-categories-3">
            Customer Reviews
          </p>
          <h2 className="hv2-font-sans hv2-categories-4">
            {" "}What our customers say{" "}
          </h2>
        </div>
        <div className="hv2-masonry-wall hv2-testimonials-3">
          {reviews.slice(0, 6).map((item, index) => {
            const info = item.reviewer?.user_info || {};
            const image =
              info.profile_image && info.signup_platform === "manual"
                ? `${process.env.REACT_APP_IMG_URL}/${info.profile_image}`
                : info.profile_image;
            return (
              <article key={item.id ?? index} className="hv2-scrapbook-card hv2-reveal hv2-testimonials-4">
                <div className="hv2-testimonials-5">
                  <StarRating rating={item.rating} size="large" color="gold" />
                </div>
                <p className="hv2-font-display hv2-testimonials-6">{item.review}</p>
                <div className="hv2-testimonials-7">
                  {image ? (
                    <img src={image} alt="" className="hv2-testimonials-8" />
                  ) : (
                    <DummyImage username={item.reviewer?.username} />
                  )}
                  <div>
                    <p className="hv2-featured-16">{item.reviewer?.username}</p>
                    <p className="hv2-hero-29">{info.city}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
