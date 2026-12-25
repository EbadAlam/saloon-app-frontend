"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _axiosClient = _interopRequireDefault(require("./axios-client"));
var _material = require("@mui/material");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function AppWrapper({
  children
}) {
  const [serverUp, setServerUp] = (0, _react.useState)(true);
  const [checking, setChecking] = (0, _react.useState)(false);
  (0, _react.useEffect)(() => {
    const checkServer = async () => {
      // try {
      //   const { data } = await axiosClient.get('/health', { timeout: 5000 });
      //   if (data?.status === "ok") {
      //     setServerUp(true);
      //   } else {
      //     setServerUp(false);
      //   }
      // } catch (error) {
      //   console.error('Error in server: ',error);
      //   setServerUp(false);
      // } finally {
      //   setChecking(false);
      // }
    };
    checkServer();
  }, []);
  if (checking) {
    return /*#__PURE__*/_react.default.createElement(_material.Box, {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      sx: {
        height: '100vh'
      }
    }, /*#__PURE__*/_react.default.createElement("h1", null, "\uD83D\uDD04 Checking server status..."), /*#__PURE__*/_react.default.createElement(_material.CircularProgress, null));
  }
  if (!serverUp) {
    return /*#__PURE__*/_react.default.createElement(_material.Box, {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      sx: {
        height: '100vh'
      }
    }, /*#__PURE__*/_react.default.createElement("div", {
      style: {
        border: '5px solid red',
        width: 'fit-content',
        padding: '5px 10px',
        rotate: '5deg'
      }
    }, /*#__PURE__*/_react.default.createElement("h1", {
      style: {
        color: 'red',
        margin: 0
      }
    }, "\uD83D\uDEA8 Server Down")), /*#__PURE__*/_react.default.createElement("p", null, "Please try again later."));
  }
  return children;
}
var _default = exports.default = AppWrapper;