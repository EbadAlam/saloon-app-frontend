import { useState } from "react";
import { CITIES } from "../../../../Utils/cities";
import { ROUTES } from "../../../../routes";
import { Link } from "react-router-dom";

function Cities({stores}) {
  console.log("stores", stores);
  const [city, setCity] = useState("karachi");

  return (
    <section className="hv2-categories-1">
      <div className="hv2-reveal hv2-cities-1">
        <div>
          <p className="hv2-categories-3">
            Neighborhood Guide
          </p>
          <h2 className="hv2-font-sans hv2-categories-4">
            {" "}Find salons in your city{" "}
          </h2>
        </div>
      </div>
      <div className="hv2-cities-3" role="tablist" aria-label="Choose a city">
        {CITIES.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={city === key}
            onClick={() => setCity(key)}
            className={city === key ? "hv2-cities-5 hv2-city-on" : "hv2-cities-5"}
          >
            {key.charAt(0).toUpperCase() + key.slice(1)}
          </button>
        ))}
      </div>
     <div className="hv2-city-grid" role="tabpanel" aria-live="polite">
  {stores
    .slice(0, 8)
    .filter((store) => store.city === city)
    .map((store) => (
      <Link to={ROUTES.getStoreFrontPage(store.slug)} key={store.id} className="hv2-city-link">
        <p className="hv2-city-title">{store.title}</p>
        <p className="hv2-city-meta">{store.address}</p>
      </Link>
    ))}

  {stores.filter((store) => store.city === city).length === 0 && (
    <p className="hv2-no-stores">
      No stores found in {city}.
    </p>
  )}
</div>
    </section>
  );
}

export default Cities;
