import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../routes";
import StarIcon from "@mui/icons-material/Star";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import "./StoreCard.scss";

function StoreCard({ storeDetails }) {
  const [isFavorite, setIsFavorite] = useState(false);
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
  const serviceTags = (storeDetails.services ?? [])
    .map((service) => service.title)
    .filter(Boolean)
    .slice(0, 2);

  return (
    <div className="store-card">
      <div className="store-img">
        <Link to={ROUTES.getStoreFrontPage(storeDetails.slug)}>
          <img
            src={`${process.env.REACT_APP_IMG_URL}${storeDetails.thumbnail}`}
            alt={storeDetails.title}
          />
        </Link>
        <button
          type="button"
          className="favorite-btn"
          aria-pressed={isFavorite}
          aria-label={`Save ${storeDetails.title} to favorites`}
          onClick={() => setIsFavorite((value) => !value)}
        >
          {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </button>
        <div className="rating">
          <StarIcon />
          <span>
            {averageRating} ({storeDetails.reviews?.length ?? 0})
          </span>
        </div>
      </div>
      <div className="store-info">
        <div className="store-heading">
          <div className="store-name">
            <Link to={ROUTES.getStoreFrontPage(storeDetails.slug)}>
              <h3>{storeDetails.title}</h3>
            </Link>
            <p className="store-address">{storeDetails.address}</p>
          </div>
          <span className="start-from">From PKR {startingPrice}</span>
        </div>
        <div className="store-tags">
          {serviceTags.map((tag, index) => (
            <span key={`${tag}-${index}`}>{tag}</span>
          ))}
        </div>
        <Link
          className="book-now"
          to={ROUTES.getBookingPage(storeDetails.slug)}
        >
          Book
        </Link>
      </div>
    </div>
  );
}

export default StoreCard;