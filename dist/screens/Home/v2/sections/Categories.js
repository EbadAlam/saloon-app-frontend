"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../../../routes");
const TILES = [{
  tile: "hv2-bento-tile hv2-reveal hv2-group hv2-categories-7",
  shade: "hv2-categories-9",
  title: "hv2-font-sans hv2-categories-12"
}, {
  tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-1 hv2-group hv2-categories-14",
  shade: "hv2-categories-15",
  title: "hv2-font-sans hv2-categories-17"
}, {
  tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-2 hv2-group hv2-categories-18",
  shade: "hv2-categories-19",
  title: "hv2-font-sans hv2-categories-17"
}, {
  tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-1 hv2-group hv2-categories-14",
  shade: "hv2-categories-19",
  title: "hv2-font-sans hv2-categories-17"
}, {
  tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-2 hv2-group hv2-categories-18",
  shade: "hv2-categories-19",
  title: "hv2-font-sans hv2-categories-17"
}, {
  tile: "hv2-bento-tile hv2-reveal hv2-group hv2-categories-20",
  shade: "hv2-categories-15",
  title: "hv2-font-sans hv2-categories-17"
}, {
  tile: "hv2-bento-tile hv2-reveal hv2-reveal-delay-1 hv2-group hv2-categories-22",
  shade: "hv2-categories-19",
  title: "hv2-font-sans hv2-categories-17"
}];
function Categories({
  categories = []
}) {
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);
  return /*#__PURE__*/React.createElement("section", {
    className: "hv2-categories-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-reveal hv2-categories-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "hv2-categories-3"
  }, "Our Services"), /*#__PURE__*/React.createElement("h2", {
    className: "hv2-font-sans hv2-categories-4"
  }, " ", "Choose the service you need", " ")), /*#__PURE__*/React.createElement("p", {
    className: "hv2-categories-5"
  }, " ", "Explore hand-picked studios vetted for craft, hygiene, and atmosphere\u2014no endless scrolling required.", " ")), /*#__PURE__*/React.createElement("div", {
    className: "hv2-categories-6"
  }, sortedCategories.slice(0, TILES.length).map((category, index) => /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    key: category.id,
    to: _routes.ROUTES.getCategoryPage(category.slug),
    className: TILES[index].tile
  }, /*#__PURE__*/React.createElement("img", {
    loading: "lazy",
    src: `${process.env.REACT_APP_IMG_URL}/${category.thumbnail}`,
    alt: category.title,
    className: "hv2-categories-8"
  }), /*#__PURE__*/React.createElement("div", {
    className: TILES[index].shade
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-categories-10"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "hv2-bento-reveal hv2-categories-11"
  }, category.services_count ?? 0, " ", category.services_count === 1 ? "service" : "services"), /*#__PURE__*/React.createElement("h3", {
    className: TILES[index].title
  }, category.title)), index === 0 && /*#__PURE__*/React.createElement("span", {
    className: "hv2-categories-13",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 5 7 7-7 7"
  }))))))));
}
var _default = exports.default = Categories;