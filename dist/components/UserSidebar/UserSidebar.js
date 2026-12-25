"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _AuthContext = require("../../contexts/AuthContext");
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _AccountCircleOutlined = _interopRequireDefault(require("@mui/icons-material/AccountCircleOutlined"));
var _CalendarTodayOutlined = _interopRequireDefault(require("@mui/icons-material/CalendarTodayOutlined"));
var _FavoriteBorderOutlined = _interopRequireDefault(require("@mui/icons-material/FavoriteBorderOutlined"));
var _LogoutOutlined = _interopRequireDefault(require("@mui/icons-material/LogoutOutlined"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function UserSidebar() {
  const {
    user,
    token,
    logout
  } = (0, _AuthContext.useAuth)();
  const navigate = (0, _reactRouterDom.useNavigate)();
  const [logoutDialogOpen, setLogoutDialogOpen] = (0, _react.useState)(false);
  if (!user && !token) {
    navigate(_routes.ROUTES.loginSignup);
  }
  const location = (0, _reactRouterDom.useLocation)();
  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
  };
  const handleCancelLogout = () => {
    setLogoutDialogOpen(false);
  };
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "sidebar"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2"
  }, user?.username), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "items"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.userProfile
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `item ${location.pathname === _routes.ROUTES.userProfile ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement(_AccountCircleOutlined.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "title"
  }, "Profile"))), user.user_info?.role == "customer" && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.userAppointment
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `item ${location.pathname === _routes.ROUTES.userAppointment ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement(_CalendarTodayOutlined.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "title"
  }, "Appointments"))), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.userFav
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `item ${location.pathname === _routes.ROUTES.userFav ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement(_FavoriteBorderOutlined.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "title"
  }, "Favorites")))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `item ${location.pathname === _routes.ROUTES.login ? "active" : ""}`,
    onClick: handleLogoutClick,
    style: {
      cursor: "pointer"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement(_LogoutOutlined.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "title"
  }, "Logout")), /*#__PURE__*/_react.default.createElement(_material.Dialog, {
    open: logoutDialogOpen,
    onClose: handleCancelLogout
  }, /*#__PURE__*/_react.default.createElement(_material.DialogTitle, null, "Confirm Logout"), /*#__PURE__*/_react.default.createElement(_material.DialogContent, null, "Are you sure you want to logout?"), /*#__PURE__*/_react.default.createElement(_material.DialogActions, null, /*#__PURE__*/_react.default.createElement(_material.Button, {
    onClick: handleCancelLogout,
    color: "inherit"
  }, "Cancel"), /*#__PURE__*/_react.default.createElement(_material.Button, {
    onClick: logout,
    color: "error",
    variant: "contained"
  }, "Logout")))));
}
var _default = exports.default = UserSidebar;