"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireDefault(require("react"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
require("./ForBusinessPage.scss");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const features = [{
  label: 'One calendar, whole team',
  description: 'Every stylist and room in a single view, so double-bookings stop happening and your front desk stops juggling a paper diary.'
}, {
  label: 'Clients who keep coming back',
  description: 'Automatic reminders cut no-shows, and booking history lets you personalise every visit without having to remember it yourself.'
}, {
  label: 'Get paid without the chasing',
  description: 'Take deposits and full payments online, before the client walks in, so cancellations stop costing you a chair.'
}, {
  label: 'A storefront that finds clients',
  description: 'Your business shows up in search the moment you go live. No separate marketing spend required to get your first booking.'
}];
const stats = [{
  number: '150,000+',
  label: 'Partner businesses'
}, {
  number: '110+',
  label: 'Countries'
}, {
  number: '350,000+',
  label: 'Stylists & professionals'
}, {
  number: '50,000+',
  label: 'Monthly bookings'
}];
function ForBusiness() {
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "forBusinessPage"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-hero"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-container fb-hero-grid"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-hero-copy"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "fb-eyebrow"
  }, "For salon & spa owners"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    component: "h1"
  }, "Run the business side without living on the phone"), /*#__PURE__*/_react.default.createElement("p", {
    className: "fb-lede"
  }, process.env.REACT_APP_NAME, " handles scheduling, reminders, and payments, so your day is spent with clients, not chasing bookings."), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-hero-actions"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.ownerLogin,
    className: "fb-primary-btn"
  }, "Get started now"), /*#__PURE__*/_react.default.createElement("button", {
    className: "fb-secondary-link",
    type: "button"
  }, "Watch an overview"))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-hero-visual"
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_BASE_URL}/for_business_page_img.png`,
    alt: "Your team's booking calendar"
  }), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-callout fb-callout-1"
  }, "Whole team, one view"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-callout fb-callout-2"
  }, "Clients book themselves in")))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-features"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-container"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-features-head"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    component: "h2"
  }, "Everything your front desk used to do"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    component: "p"
  }, "Not a bigger to-do list, a shorter one. Here's what moves off your plate.")), features.map(feature => /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-feature-row",
    key: feature.label
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-feature-label"
  }, feature.label), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-feature-desc"
  }, feature.description))))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-quote-section"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-container"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    className: "fb-quote-mark"
  }, "\""), /*#__PURE__*/_react.default.createElement("blockquote", null, "We used to lose an hour a day just confirming appointments over the phone. Now clients book themselves, and no-shows have basically disappeared."), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-quote-attribution"
  }, /*#__PURE__*/_react.default.createElement("strong", null, "Salon owner"), " \u2014 testimonial pending, replace before launch"))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-stats"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-container fb-stats-row"
  }, stats.map(stat => /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-stat",
    key: stat.label
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "fb-stat-number"
  }, stat.number), /*#__PURE__*/_react.default.createElement("span", {
    className: "fb-stat-label"
  }, stat.label))))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-close"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "fb-container"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    component: "h2"
  }, "Ready to fill your calendar?"), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.ownerLogin,
    className: "fb-primary-btn"
  }, "Get started now"), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.pricing,
    className: "fb-close-link"
  }, "View pricing"))));
}
var _default = exports.default = ForBusiness;