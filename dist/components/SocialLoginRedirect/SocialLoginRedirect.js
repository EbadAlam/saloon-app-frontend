"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _AuthContext = require("../../contexts/AuthContext");
var _reactRouterDom = require("react-router-dom");
var _RoleRedirector = _interopRequireDefault(require("../RoleRedirector/RoleRedirector"));
var _routes = require("../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function SocialLoginRedirect() {
  const {
    login
  } = (0, _AuthContext.useAuth)();
  const [searchParams] = (0, _reactRouterDom.useSearchParams)();
  const navigate = (0, _reactRouterDom.useNavigate)();
  const [userData, setUserData] = (0, _react.useState)(null);
  (0, _react.useEffect)(() => {
    const token = searchParams.get("token");
    const user = searchParams.get("user");
    const parsedUser = JSON.parse(user);
    if (token && parsedUser) {
      login(parsedUser, token);
      setUserData(parsedUser);
    } else {
      navigate(_routes.ROUTES.loginSignup);
    }
  }, [searchParams, navigate, login]);
  if (userData) {
    return /*#__PURE__*/_react.default.createElement(_RoleRedirector.default, {
      user: userData
    });
  }
  return /*#__PURE__*/_react.default.createElement("p", null, "Processing login...");
}
var _default = exports.default = SocialLoginRedirect;