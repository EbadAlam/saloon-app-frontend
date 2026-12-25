"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
require("../css/bootstrap/css/bootstrap.min.css");
require("../css/fonts/circular-std/style.css");
require("../css/fonts/fontawesome/css/fontawesome-all.css");
require("../css/fonts/material-design-iconic-font/css/materialdesignicons.min.css");
require("../css/libs/css/style.css");
var _reactRouterDom = require("react-router-dom");
var _AuthContext = require("../../../contexts/AuthContext");
var _Loader = _interopRequireDefault(require("../../Loader/Loader"));
var _routes = require("../../../routes");
var _NotificationBell = _interopRequireDefault(require("../../NotificationBell/NotificationBell"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function Header() {
  const {
    user,
    logout
  } = (0, _AuthContext.useAuth)();
  const [headerProfile, setHeaderProfile] = (0, _react.useState)(false);
  const [loading, setLoading] = (0, _react.useState)(false);
  const navigate = (0, _reactRouterDom.useNavigate)();
  const headerProfileClick = () => {
    setHeaderProfile(!headerProfile);
  };
  const handleLogout = () => {
    logout();
    navigate(_routes.ROUTES.loginSignup, {
      replace: true,
      state: {
        redirectToState: "home"
      }
    });
  };
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "dashboard-header"
  }, /*#__PURE__*/_react.default.createElement("nav", {
    className: "navbar navbar-expand-lg bg-white fixed-top"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    className: "navbar-brand",
    style: {
      color: "#333333"
    }
  }, "Saloon Appointment"), /*#__PURE__*/_react.default.createElement("div", {
    className: "collapse navbar-collapse ",
    id: "navbarSupportedContent"
  }, loading ? /*#__PURE__*/_react.default.createElement(_Loader.default, null) : /*#__PURE__*/_react.default.createElement("ul", {
    className: "navbar-nav ml-auto navbar-right-top"
  }, /*#__PURE__*/_react.default.createElement("li", {
    className: "nav-item dropdown nav-user"
  }, /*#__PURE__*/_react.default.createElement(_NotificationBell.default, null)), /*#__PURE__*/_react.default.createElement("li", {
    className: "nav-item dropdown nav-user"
  }, /*#__PURE__*/_react.default.createElement("a", {
    onClick: headerProfileClick,
    className: "nav-link nav-user-img",
    href: "#",
    id: "navbarDropdownMenuLink2"
  }, user.user_info?.profile_image ? user.user_info?.signup_platform == "manual" ? /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}/${user.user_info.profile_image}`,
    alt: "",
    className: "user-avatar-md rounded-circle"
  }) : /*#__PURE__*/_react.default.createElement("img", {
    src: user.user_info.profile_image,
    alt: "",
    className: "user-avatar-md rounded-circle"
  }) : /*#__PURE__*/_react.default.createElement("img", {
    src: `https://dummyimage.com/200x200/2b2b2b/ffffff.png&text=${user.username}`,
    alt: "",
    className: "user-avatar-md rounded-circle"
  })), headerProfile ? /*#__PURE__*/_react.default.createElement("div", {
    className: "dropdown-menu dropdown-menu-right nav-user-dropdown",
    style: {
      display: "block"
    }
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "nav-user-info"
  }, /*#__PURE__*/_react.default.createElement("h5", {
    className: "mb-0 text-white nav-user-name text-capitalize"
  }, user.username)), /*#__PURE__*/_react.default.createElement("a", {
    onClick: handleLogout,
    style: {
      cursor: "pointer"
    },
    className: "dropdown-item"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "fas fa-power-off mr-2"
  }), "Logout")) : null)))));
}
var _default = exports.default = Header;