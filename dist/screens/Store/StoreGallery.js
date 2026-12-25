"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function StoreGalleryPage() {
  const location = (0, _reactRouterDom.useLocation)();
  const gallery = location.state?.gallery || [];
  const navigate = (0, _reactRouterDom.useNavigate)();
  (0, _react.useEffect)(() => {
    if (gallery.length === 0) {
      navigate(_routes.ROUTES.home);
    }
  }, [gallery, location.state?.slug, navigate]);
  const renderGallery = () => {
    const rows = [];
    let i = 0;
    while (i < gallery.length) {
      rows.push(/*#__PURE__*/_react.default.createElement("div", {
        key: i,
        style: {
          display: "flex",
          gap: "10px",
          marginBottom: "10px"
        }
      }, /*#__PURE__*/_react.default.createElement("img", {
        src: `${process.env.REACT_APP_IMG_URL}/${gallery[i].image}`,
        alt: "",
        style: {
          width: "100%",
          borderRadius: "10px",
          objectFit: "cover"
        }
      })));
      i++;
      if (i < gallery.length) {
        rows.push(/*#__PURE__*/_react.default.createElement("div", {
          key: `row-${i}`,
          style: {
            display: "flex",
            gap: "10px",
            marginBottom: "10px"
          }
        }, /*#__PURE__*/_react.default.createElement("img", {
          src: `${process.env.REACT_APP_IMG_URL}/${gallery[i].image}`,
          alt: "",
          style: {
            flex: 1,
            height: "300px",
            borderRadius: "10px",
            objectFit: "cover"
          }
        }), gallery[i + 1] && /*#__PURE__*/_react.default.createElement("img", {
          src: `${process.env.REACT_APP_IMG_URL}/${gallery[i + 1].image}`,
          alt: "",
          style: {
            flex: 1,
            height: "300px",
            borderRadius: "10px",
            objectFit: "cover"
          }
        })));
        i += 2;
      }
    }
    return rows;
  };
  return /*#__PURE__*/_react.default.createElement("div", {
    style: {
      padding: "20px"
    }
  }, gallery.length > 0 ? renderGallery() : /*#__PURE__*/_react.default.createElement("p", null, "No images in gallery"));
}
var _default = exports.default = StoreGalleryPage;