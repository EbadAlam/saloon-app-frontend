"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = Cards;
var React = _interopRequireWildcard(require("react"));
var _Card = _interopRequireDefault(require("@mui/material/Card"));
var _CardActions = _interopRequireDefault(require("@mui/material/CardActions"));
var _CardContent = _interopRequireDefault(require("@mui/material/CardContent"));
var _CardMedia = _interopRequireDefault(require("@mui/material/CardMedia"));
var _Button = _interopRequireDefault(require("@mui/material/Button"));
var _Typography = _interopRequireDefault(require("@mui/material/Typography"));
var _routes = require("../../../routes");
var _reactRouterDom = require("react-router-dom");
var _material = require("@mui/material");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function Cards({
  storeData
}) {
  return /*#__PURE__*/React.createElement(_Card.default, {
    sx: {
      maxWidth: 800,
      position: 'relative'
    }
  }, storeData.is_active_by_admin != 1 && /*#__PURE__*/React.createElement(_material.Box, {
    className: "overlay disabledStore"
  }, "This store is disabled by admin"), /*#__PURE__*/React.createElement(_CardMedia.default, {
    sx: {
      height: 300
    },
    image: `${process.env.REACT_APP_IMG_URL}${storeData.thumbnail}`,
    title: storeData.title
  }), /*#__PURE__*/React.createElement(_CardContent.default, null, /*#__PURE__*/React.createElement(_Typography.default, {
    gutterBottom: true,
    variant: "h5",
    component: "div"
  }, storeData.title, storeData.status != 'active' && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'red'
    }
  }, " (Waiting for approval by admin)")), /*#__PURE__*/React.createElement(_Typography.default, {
    gutterBottom: true,
    variant: "h6",
    component: "div",
    sx: {
      color: "text.secondary"
    }
  }, "Address: ", storeData.address), /*#__PURE__*/React.createElement(_Typography.default, {
    variant: "body2",
    sx: {
      color: "text.secondary"
    }
  }, storeData.about ? storeData.about : "No details about this store"), storeData && storeData?.services_categories?.length < 1 && /*#__PURE__*/React.createElement(_material.Alert, {
    severity: "error",
    sx: {
      mb: 2
    }
  }, "Your store doesn't have service categories!\xA0", /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddCategory(storeData.id)
  }, "Add now")), storeData && storeData?.services?.length < 1 && /*#__PURE__*/React.createElement(_material.Alert, {
    severity: "error",
    sx: {
      mb: 2
    }
  }, storeData?.services_categories?.length < 1 ? /*#__PURE__*/React.createElement(React.Fragment, null, "Your store doesn't have services! You must\xA0", /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddCategory(storeData.id)
  }, "add service categories"), "\xA0 before you can add services.") : /*#__PURE__*/React.createElement(React.Fragment, null, "Your store doesn't have services!\xA0", /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddServices(storeData.id),
    state: {
      servicesCategories: storeData.services_categories
    }
  }, "Add now"))), storeData && storeData?.working_hours?.length < 1 && /*#__PURE__*/React.createElement(_material.Alert, {
    severity: "error",
    sx: {
      mb: 2
    }
  }, "Your store doesn't have working hours!", " ", /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddWorkingHours(storeData.id)
  }, "Add now"))), /*#__PURE__*/React.createElement(_CardActions.default, {
    className: "store_btns"
  }, /*#__PURE__*/React.createElement(_material.Stack, {
    direction: "row",
    gap: 2,
    flexWrap: "wrap"
  }, /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    component: "a",
    to: _routes.ROUTES.getStoreFrontPage(storeData.slug),
    target: "_blank",
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(_Button.default, {
    size: "small"
  }, "View Store")), /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminEditStore(storeData.id),
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(_Button.default, {
    size: "small"
  }, "Edit store"))), /*#__PURE__*/React.createElement(_material.Stack, {
    direction: "row",
    gap: 2,
    flexWrap: "wrap"
  }, /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddCategory(storeData.id),
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(_Button.default, {
    size: "small"
  }, "Services Categories (", storeData.services_categories?.length ?? 0, ")")), storeData?.services_categories?.length > 0 && /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddServices(storeData.id),
    state: {
      servicesCategories: storeData.services_categories
    },
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(_Button.default, {
    size: "small"
  }, "Services (", storeData.services?.length ?? 0, ")"))), /*#__PURE__*/React.createElement(_material.Stack, {
    direction: "row",
    gap: 2,
    flexWrap: "wrap"
  }, /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddWorkingHours(storeData.id),
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(_Button.default, {
    size: "small"
  }, "Working Hours (", storeData.working_hours?.length ?? 0, ")")), /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddTeamMembers(storeData.id),
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(_Button.default, {
    size: "small"
  }, "Team Members (", storeData.workers?.length ?? 0, ")"))), /*#__PURE__*/React.createElement(_material.Stack, {
    direction: "row",
    gap: 2,
    flexWrap: "wrap"
  }, /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminBookings(storeData.id),
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(_material.Badge, {
    badgeContent: storeData?.bookings.filter(b => b.is_seen == 'false').length,
    color: "primary"
  }, /*#__PURE__*/React.createElement(_Button.default, {
    size: "small"
  }, "Bookings (", storeData.bookings?.length ?? 0, ")"))), /*#__PURE__*/React.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminReviews(storeData.id),
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(_Button.default, {
    size: "small"
  }, "Reviews (", storeData.reviews?.length ?? 0, ")")))));
}