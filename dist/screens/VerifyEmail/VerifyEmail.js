"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _material = require("@mui/material");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _routes = require("../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function VerifyEmail() {
  const {
    id,
    token
  } = (0, _reactRouterDom.useParams)();
  const [status, setStatus] = (0, _react.useState)('loading');
  const [message, setMessage] = (0, _react.useState)('');
  const hasCalledRef = (0, _react.useRef)(false);
  (0, _react.useEffect)(() => {
    if (hasCalledRef.current) return;
    hasCalledRef.current = true;
    const verify = async () => {
      try {
        const {
          data
        } = await _axiosClient.default.get(`/verify-email/${id}/${token}`);
        setStatus('success');
        setMessage(data.message || 'Email verified successfully.');
      } catch (err) {
        setStatus('error');
        const msg = err.response?.data?.message || 'Verification failed.';
        setMessage(msg);
      }
    };
    verify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      maxWidth: 600,
      m: 'auto',
      mt: 8,
      textAlign: 'center'
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h5",
    gutterBottom: true
  }, "Email Verification"), status === 'loading' && /*#__PURE__*/_react.default.createElement(_material.CircularProgress, null), status === 'success' && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.Alert, {
    severity: "success"
  }, message), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.home,
    rel: "noopener noreferrer"
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    size: "small"
  }, "Home"))), status === 'error' && /*#__PURE__*/_react.default.createElement(_material.Alert, {
    severity: "error"
  }, message));
}
var _default = exports.default = VerifyEmail;