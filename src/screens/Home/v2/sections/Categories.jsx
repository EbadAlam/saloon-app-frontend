import { Link } from "react-router-dom";
import { ROUTES } from "../../../../routes";

const TILES = [
  { tile: "hv2-bento-tile hv2-reveal hv2-group hv2-categories-7", shade: "hv2-categories-9", title: "hv2-font-sans hv2-categories-12" },
  { tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-1 hv2-group hv2-categories-14", shade: "hv2-categories-15", title: "hv2-font-sans hv2-categories-17" },
  { tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-2 hv2-group hv2-categories-18", shade: "hv2-categories-19", title: "hv2-font-sans hv2-categories-17" },
  { tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-1 hv2-group hv2-categories-14", shade: "hv2-categories-19", title: "hv2-font-sans hv2-categories-17" },
  { tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-2 hv2-group hv2-categories-18", shade: "hv2-categories-19", title: "hv2-font-sans hv2-categories-17" },
  { tile: "hv2-bento-tile hv2-reveal hv2-group hv2-categories-20", shade: "hv2-categories-15", title: "hv2-font-sans hv2-categories-17" },
  { tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-1 hv2-group hv2-categories-22", shade: "hv2-categories-19", title: "hv2-font-sans hv2-categories-17" },
];

function Categories({ categories = [] }) {
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);
  return (
    <section className="hv2-categories-1">
      <div className="hv2-reveal hv2-categories-2">
        <div>
          <p className="hv2-categories-3">
            Our Services
          </p>
          <h2 className="hv2-font-sans hv2-categories-4">
            {" "}Choose the service you need{" "}
          </h2>
        </div>
        <p className="hv2-categories-5">
          {" "}Explore hand-picked studios vetted for craft, hygiene, and atmosphere—no endless scrolling required.{" "}
        </p>
      </div>
      <div className="hv2-categories-6">
        {sortedCategories.slice(0, TILES.length).map((category, index) => (
          <Link key={category.id} to={ROUTES.getCategoryPage(category.slug)} className={TILES[index].tile}>
            <img
              loading="lazy"
              src={`${process.env.REACT_APP_IMG_URL}/${category.thumbnail}`}
              alt={category.title}
              className="hv2-categories-8"
            />
            <div className={TILES[index].shade} />
            <div className="hv2-categories-10">
              <div>
                <span className="hv2-bento-reveal hv2-categories-11">
                  {category.services_count ?? 0} {category.services_count === 1 ? "service" : "services"}
                </span>
                <h3 className={TILES[index].title}>{category.title}</h3>
              </div>
              {index === 0 && (
                <span className="hv2-categories-13" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;
