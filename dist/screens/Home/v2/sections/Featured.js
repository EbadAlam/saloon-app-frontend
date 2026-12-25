"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _CarouselNew = _interopRequireDefault(require("../../../../components/Carousel/CarouselNew"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function Featured({
  stores
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "hv2-salons",
    className: "hv2-featured-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-featured-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-reveal hv2-featured-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "hv2-categories-3"
  }, "Top Picks"), /*#__PURE__*/React.createElement("h2", {
    className: "hv2-font-sans hv2-categories-4"
  }, " ", "Best salons for you", " ")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(_CarouselNew.default, {
    stores: stores
  })));
}
var _default = exports.default = Featured;