"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _Menu = _interopRequireDefault(require("@mui/icons-material/Menu"));
var _ArrowForward = _interopRequireDefault(require("@mui/icons-material/ArrowForward"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _AuthContext = require("../../contexts/AuthContext");
var _DummyImage = _interopRequireDefault(require("../DummyImage/DummyImage"));
var _KeyboardArrowDown = _interopRequireDefault(require("@mui/icons-material/KeyboardArrowDown"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function MenuButton() {
  const {
    user,
    token,
    logout
  } = (0, _AuthContext.useAuth)();
  const location = (0, _reactRouterDom.useLocation)();
  const [open, setOpen] = (0, _react.useState)(false);
  const menuRef = (0, _react.useRef)();
  const handleToggle = () => {
    setOpen(prev => !prev);
  };
  const handleClickOutside = e => {
    if (menuRef.current && !menuRef.current.contains(e.target)) {
      setOpen(false);
    }
  };
  (0, _react.useEffect)(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    position: "relative",
    ref: menuRef
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    id: "basic-button",
    onClick: handleToggle,
    endIcon: user && token ? /*#__PURE__*/_react.default.createElement(_KeyboardArrowDown.default, null) : /*#__PURE__*/_react.default.createElement(_Menu.default, null)
  }, user && token ? user?.user_info?.profile_image ? user?.user_info?.signup_platform == "manual" ? /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}/${user?.user_info.profile_image}`,
    alt: "Profile",
    className: "user_profile_img"
  }) : /*#__PURE__*/_react.default.createElement("img", {
    src: user?.user_info.profile_image,
    alt: "",
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/_react.default.createElement(_DummyImage.default, {
    username: user?.username
  }) : 'Menu'), open && /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "custom-menu",
    sx: {
      position: 'absolute',
      top: '100%',
      right: 0,
      backgroundColor: '#fff',
      boxShadow: 3,
      borderRadius: 2,
      minWidth: 300,
      zIndex: 10,
      p: 1,
      top: '50px'
    }
  }, user && token ? /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, user.user_info?.role == 'owner' && /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: "Dashboard",
    to: _routes.ROUTES.adminDashboard,
    onClick: () => setOpen(false)
  }), /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: "Profile",
    to: _routes.ROUTES.userProfile,
    onClick: () => setOpen(false)
  }), user.user_info?.role == 'customer' && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: "Appointments",
    to: _routes.ROUTES.userAppointment,
    onClick: () => setOpen(false)
  }), /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: "Favorites",
    to: _routes.ROUTES.userFav,
    onClick: () => setOpen(false)
  })), /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: "Logout",
    onClick: () => {
      setOpen(false);
      logout();
    }
  })) : /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h6",
    sx: {
      px: 2,
      py: 1
    },
    className: "menu-headings"
  }, "For Customers"), /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: "Log in or sign up",
    to: `${_routes.ROUTES.loginSignup}?redirectTo=${encodeURIComponent(location.pathname)}`,
    onClick: () => setOpen(false)
  }), /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: "Download the app",
    to: _routes.ROUTES.getTheApp,
    onClick: () => setOpen(false)
  }), /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: "Help and support",
    onClick: () => setOpen(false)
  }), /*#__PURE__*/_react.default.createElement(_material.Divider, {
    sx: {
      my: 1
    }
  }), /*#__PURE__*/_react.default.createElement(CustomMenuItem, {
    label: /*#__PURE__*/_react.default.createElement(_material.Box, {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 1
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h6",
      className: "menu-headings"
    }, "For businesses"), /*#__PURE__*/_react.default.createElement(_ArrowForward.default, null)),
    to: _routes.ROUTES.forBusiness,
    onClick: () => setOpen(false)
  }))));
}
const CustomMenuItem = ({
  label,
  to,
  onClick
}) => {
  const content = /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      px: 2,
      py: 1,
      cursor: 'pointer',
      fontSize: '18px',
      fontFamily: 'Barlow'
    },
    onClick: onClick
  }, label);
  return to ? /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: to,
    style: {
      textDecoration: 'none',
      color: 'inherit'
    }
  }, content) : content;
};
var _default = exports.default = MenuButton;