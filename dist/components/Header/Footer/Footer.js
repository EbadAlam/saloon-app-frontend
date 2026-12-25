"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../../routes");
var _Google = _interopRequireDefault(require("@mui/icons-material/Google"));
var _Apple = _interopRequireDefault(require("@mui/icons-material/Apple"));
var _material = require("@mui/material");
var _ArrowOutward = _interopRequireDefault(require("@mui/icons-material/ArrowOutward"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const headingSx = {
  fontFamily: "'Fredoka', sans-serif",
  fontWeight: 600,
  fontSize: '15px',
  color: 'var(--dark-text)',
  textTransform: 'uppercase',
  letterSpacing: '0.04em'
};
const linkSx = {
  fontFamily: "'Fredoka', sans-serif",
  fontSize: '15px',
  color: 'var(--muted-text)',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  '&:hover': {
    color: 'var(--primary-color)'
  }
};
function Footer() {
  return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement("footer", {
    className: "footerr"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container footer-inner"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "footer-inner-div footer-inner-div-logo"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "logo"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.home
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_BASE_URL}/logo-big.png`,
    alt: "Site Logo",
    style: {
      filter: 'brightness(0)'
    }
  })))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "footer-inner-div"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: headingSx
  }, "About ", process.env.REACT_APP_NAME), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    sx: linkSx
  }, "Careers")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.helpCenter,
    style: linkSx
  }, "Help & Support")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.blogs,
    style: linkSx
  }, "Blog")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Sitemap"))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "footer-inner-div"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: headingSx
  }, "For business"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.forBusiness,
    style: linkSx
  }, "For Partner")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.pricing,
    style: linkSx
  }, "Pricing")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Support")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.status,
    style: linkSx
  }, "Status"))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "footer-inner-div"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: headingSx
  }, "Legal"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Privacy Policy")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Terms of Service")), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Terms of use"))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "footer-inner-div"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: headingSx
  }, "Find us on social"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Facebook ", /*#__PURE__*/_react.default.createElement(_ArrowOutward.default, {
    sx: {
      fontSize: '15px'
    }
  }))), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Instagram ", /*#__PURE__*/_react.default.createElement(_ArrowOutward.default, {
    sx: {
      fontSize: '15px'
    }
  }))), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Linkedin ", /*#__PURE__*/_react.default.createElement(_ArrowOutward.default, {
    sx: {
      fontSize: '15px'
    }
  }))), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    style: linkSx
  }, "Twitter ", /*#__PURE__*/_react.default.createElement(_ArrowOutward.default, {
    sx: {
      fontSize: '15px'
    }
  })))))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "footer_bottom",
    sx: {
      background: 'var(--dark-text)',
      color: '#fff',
      fontFamily: "'Fredoka', sans-serif",
      fontSize: '13px',
      textAlign: 'center',
      padding: '16px'
    }
  }, "\xA9 ", new Date().getFullYear(), " ", process.env.REACT_APP_NAME, ". All rights reserved."));
}
var _default = exports.default = Footer;