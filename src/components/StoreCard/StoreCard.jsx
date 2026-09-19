import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes";
import StarIcon from "@mui/icons-material/Star";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import "./StoreCard.scss";
function StoreCard({ storeDetails }) {
  // console.log('storeDetails: ',storeDetails);
  const calculateAverageRating = (reviews = []) => {
    const total = reviews.reduce(
      (sum, r) => sum + parseFloat(r.rating || 0),
      0,
    );
    return reviews.length > 0 ? (total / reviews.length).toFixed(1) : "0";
  };
  const getStartingPrice = (services = [], bundles = []) => {
    const prices = [
      ...services.map((s) => parseFloat(s.price || 0)),
      ...bundles.map((b) => parseFloat(b.price || 0)),
    ].filter((p) => p > 0);

    return prices.length > 0 ? Math.min(...prices) : "0";
  };

  const averageRating = calculateAverageRating(storeDetails.reviews);
  const startingPrice = getStartingPrice(
    storeDetails.services,
    storeDetails.bundles,
  );
  // console.log('averageRating: ',storeDetails.title,averageRating);
  return (
    <div className="store-card">
      <Link
        style={{ display: "block" }}
        to={ROUTES.getStoreFrontPage(storeDetails.slug)}
      >
        <div className="store-img">
          <img
            src={`${process.env.REACT_APP_IMG_URL}${storeDetails.thumbnail}`}
            alt=""
          />
        </div>
      </Link>
      <div className="store-info">
        <Link
          style={{ display: "block" }}
          to={ROUTES.getStoreFrontPage(storeDetails.slug)}
        >
          <div className="store-title">
            <h3>{storeDetails.title}</h3>
          </div>
        </Link>
        <div className="store-address">
          <LocationOnOutlinedIcon />
          <p>{storeDetails.address}</p>
        </div>
        <div className="rating-reviews">
          <div className="rating">
            <StarIcon />
            <span>{averageRating}</span>
          </div>
          <div className="reviews">
            <p>
              (
              {storeDetails.reviews.length == 1
                ? `${storeDetails.reviews.length} Review`
                : `${storeDetails.reviews.length} Reviews`}
              )
            </p>
          </div>
        </div>
        <hr className="divider" />
        <div className="card-footer">
          <div className="start-from">
            <p>
              starting from <br />
              <span>PKR {startingPrice}</span>
            </p>
          </div>
          <div className="book-now">
            <Link to={ROUTES.getBookingPage(storeDetails.slug)}>
              <button>Book Now</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoreCard;
