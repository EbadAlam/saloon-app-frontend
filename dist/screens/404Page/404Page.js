"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactRouterDom = require("react-router-dom");
var _MainComponent = _interopRequireDefault(require("../../components/MainComponent/MainComponent"));
var _routes = require("../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function PageNotFound() {
  return /*#__PURE__*/_react.default.createElement("div", {
    style: {
      minHeight: '70vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      background: 'var(--background-color)',
      padding: '60px 20px'
    }
  }, /*#__PURE__*/_react.default.createElement("p", {
    style: {
      fontFamily: "'Fredoka', sans-serif",
      fontSize: '15px',
      color: 'var(--secondary-color)',
      fontWeight: 500,
      marginBottom: '10px'
    }
  }, "404"), /*#__PURE__*/_react.default.createElement("h1", {
    style: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '42px',
      color: 'var(--dark-text)',
      margin: '0 0 14px'
    }
  }, "This page stepped out for an appointment"), /*#__PURE__*/_react.default.createElement("p", {
    style: {
      fontFamily: "'Fredoka', sans-serif",
      fontWeight: 300,
      fontSize: '17px',
      color: 'var(--muted-text)',
      maxWidth: '46ch',
      margin: '0 0 34px'
    }
  }, "The page you're looking for doesn't exist, or may have moved. Let's get you back to booking."), /*#__PURE__*/_react.default.createElement("div", {
    style: {
      display: 'flex',
      gap: '18px',
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.home,
    style: {
      fontFamily: "'Fredoka', sans-serif",
      fontWeight: 500,
      fontSize: '16px',
      background: 'var(--dark-text)',
      color: '#fff',
      padding: '13px 28px',
      borderRadius: '30px',
      textDecoration: 'none'
    }
  }, "Back to home"), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.searchPage,
    style: {
      fontFamily: "'Fredoka', sans-serif",
      fontWeight: 500,
      fontSize: '16px',
      color: 'var(--dark-text)',
      padding: '13px 28px',
      borderRadius: '30px',
      border: '1px solid var(--soft-pink)',
      textDecoration: 'none'
    }
  }, "Find a salon")));
}
var _default = exports.default = PageNotFound;