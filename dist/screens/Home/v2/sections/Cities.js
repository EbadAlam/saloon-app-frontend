"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = require("react");
var _cities = require("../../../../Utils/cities");
var _routes = require("../../../../routes");
var _reactRouterDom = require("react-router-dom");
function Cities({
  stores
}) {
  console.log("stores", stores);
  const [city, setCity] = (0, _react.useState)("karachi");
  return /*#__PURE__*/React.createElement("section", {
    className: "hv2-categories-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-reveal hv2-cities-1"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "hv2-categories-3"
  }, "Neighborhood Guide"), /*#__PURE__*/React.createElement("h2", {
    className: "hv2-font-sans hv2-categories-4"
  }, " ", "Find salons in your city", " "))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-cities-3",
    role: "tablist",
    "aria-label": "Choose a city"
  }, _cities.CITIES.map(key => /*#__PURE__*/React.createElement("button", {
    key: key,
    type: "button",
    role: "tab",
    "aria-selected": city === key,
    onClick: () => setCity(key),
    className: city === key ? "hv2-cities-5 hv2-city-on" : "hv2-cities-5"
  }, key.charAt(0).toUpperCase() + key.slice(1)))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-city-grid",
    role: "tabpanel",
    "aria-live": "polite"
  }, stores.slice(0, 8).filter(store => store.city === city).map(store => /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreFrontPage(store.slug),
    key: store.id,
    className: "hv2-city-link"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hv2-city-title"
  }, store.title), /*#__PURE__*/React.createElement("p", {
    className: "hv2-city-meta"
  }, store.address))), stores.filter(store => store.city === city).length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "hv2-no-stores"
  }, "No stores found in ", city, ".")));
}
var _default = exports.default = Cities;