"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _Star = _interopRequireDefault(require("@mui/icons-material/Star"));
var _Favorite = _interopRequireDefault(require("@mui/icons-material/Favorite"));
var _FavoriteBorder = _interopRequireDefault(require("@mui/icons-material/FavoriteBorder"));
require("./StoreCard.scss");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function StoreCard({
  storeDetails
}) {
  const [isFavorite, setIsFavorite] = (0, _react.useState)(false);
  const calculateAverageRating = (reviews = []) => {
    const total = reviews.reduce((sum, r) => sum + parseFloat(r.rating || 0), 0);
    return reviews.length > 0 ? (total / reviews.length).toFixed(1) : "0";
  };
  const getStartingPrice = (services = [], bundles = []) => {
    const prices = [...services.map(s => parseFloat(s.price || 0)), ...bundles.map(b => parseFloat(b.price || 0))].filter(p => p > 0);
    return prices.length > 0 ? Math.min(...prices) : "0";
  };
  const averageRating = calculateAverageRating(storeDetails.reviews);
  const startingPrice = getStartingPrice(storeDetails.services, storeDetails.bundles);
  const serviceTags = (storeDetails.services ?? []).map(service => service.title).filter(Boolean).slice(0, 2);
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "store-card"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "store-img"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreFrontPage(storeDetails.slug)
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${storeDetails.thumbnail}`,
    alt: storeDetails.title
  })), /*#__PURE__*/_react.default.createElement("button", {
    type: "button",
    className: "favorite-btn",
    "aria-pressed": isFavorite,
    "aria-label": `Save ${storeDetails.title} to favorites`,
    onClick: () => setIsFavorite(value => !value)
  }, isFavorite ? /*#__PURE__*/_react.default.createElement(_Favorite.default, null) : /*#__PURE__*/_react.default.createElement(_FavoriteBorder.default, null)), /*#__PURE__*/_react.default.createElement("div", {
    className: "rating"
  }, /*#__PURE__*/_react.default.createElement(_Star.default, null), /*#__PURE__*/_react.default.createElement("span", null, averageRating, " (", storeDetails.reviews?.length ?? 0, ")"))), /*#__PURE__*/_react.default.createElement("div", {
    className: "store-info"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "store-heading"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "store-name"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreFrontPage(storeDetails.slug)
  }, /*#__PURE__*/_react.default.createElement("h3", null, storeDetails.title)), /*#__PURE__*/_react.default.createElement("p", {
    className: "store-address"
  }, storeDetails.address)), /*#__PURE__*/_react.default.createElement("span", {
    className: "start-from"
  }, "From PKR ", startingPrice)), /*#__PURE__*/_react.default.createElement("div", {
    className: "store-tags"
  }, serviceTags.map((tag, index) => /*#__PURE__*/_react.default.createElement("span", {
    key: `${tag}-${index}`
  }, tag))), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    className: "book-now",
    to: _routes.ROUTES.getBookingPage(storeDetails.slug)
  }, "Book")));
}
var _default = exports.default = StoreCard;