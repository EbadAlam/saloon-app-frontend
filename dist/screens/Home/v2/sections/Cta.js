"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../../../routes");
function Cta() {
  return /*#__PURE__*/React.createElement("section", {
    id: "hv2-download-cta",
    className: "hv2-cta-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-reveal hv2-cta-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-blob-mask-1 hv2-cta-3",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-blob-mask-2 hv2-cta-4",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-cta-5"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hv2-cta-6"
  }, "Beauty Hub"), /*#__PURE__*/React.createElement("h2", {
    className: "hv2-font-sans hv2-cta-7"
  }, " ", "Book your salon", " ", /*#__PURE__*/React.createElement("span", {
    className: "hv2-marquee-4"
  }, "easily")), /*#__PURE__*/React.createElement("p", {
    className: "hv2-cta-8"
  }, " ", "Your next quiet hour, fresh colour, or restorative massage is waiting at a studio right down the street.", " "), /*#__PURE__*/React.createElement("div", {
    className: "hv2-cta-9"
  }, /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    className: "hv2-btn-outline-light hv2-cta-10",
    to: _routes.ROUTES.getTheApp
  }, " ", "Download the app", " "), /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    className: "hv2-btn-coral hv2-cta-11",
    to: _routes.ROUTES.customerLogin
  }, " ", "Join now", " ")))));
}
var _default = exports.default = Cta;