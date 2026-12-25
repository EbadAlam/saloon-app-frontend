"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactRouterDom = require("react-router-dom");
var _ArrowBack = _interopRequireDefault(require("@mui/icons-material/ArrowBack"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function BackButton({
  fallback = '/'
}) {
  const navigate = (0, _reactRouterDom.useNavigate)();
  const handleClick = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fallback);
    }
  };
  return /*#__PURE__*/_react.default.createElement("button", {
    style: S.backBtn,
    onClick: handleClick
  }, /*#__PURE__*/_react.default.createElement(_ArrowBack.default, null), "Back");
}
var _default = exports.default = BackButton;
const S = {
  backBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 18px",
    borderRadius: "8px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500
  }
};