"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _reactHelmetAsync = require("react-helmet-async");
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _SkeletonHome = _interopRequireDefault(require("../../../components/Loader/SkeletonHome"));
var _SnackBarContext = require("../../../contexts/SnackBarContext");
var _storeRecentlyViewed = require("../../../Utils/storeRecentlyViewed");
var _useHomeV2Effects = _interopRequireDefault(require("./useHomeV2Effects"));
var _Hero = _interopRequireDefault(require("./sections/Hero"));
var _Marquee = _interopRequireDefault(require("./sections/Marquee"));
var _Categories = _interopRequireDefault(require("./sections/Categories"));
var _HowItWorks = _interopRequireDefault(require("./sections/HowItWorks"));
var _Featured = _interopRequireDefault(require("./sections/Featured"));
var _Offers = _interopRequireDefault(require("./sections/Offers"));
var _Stats = _interopRequireDefault(require("./sections/Stats"));
var _AppShowcase = _interopRequireDefault(require("./sections/AppShowcase"));
var _Testimonials = _interopRequireDefault(require("./sections/Testimonials"));
var _Professionals = _interopRequireDefault(require("./sections/Professionals"));
var _Pricing = _interopRequireDefault(require("./sections/Pricing"));
var _Blogs = _interopRequireDefault(require("./sections/Blogs"));
var _Cities = _interopRequireDefault(require("./sections/Cities"));
var _Faq = _interopRequireDefault(require("./sections/Faq"));
var _Cta = _interopRequireDefault(require("./sections/Cta"));
require("./Home.scss");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function Home() {
  const location = (0, _reactRouterDom.useLocation)();
  const rootRef = (0, _react.useRef)(null);
  const [loading, setLoading] = (0, _react.useState)(true);
  const [stores, setStores] = (0, _react.useState)({});
  const [categories, setCategories] = (0, _react.useState)([]);
  const [reviews, setReviews] = (0, _react.useState)([]);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  (0, _useHomeV2Effects.default)(rootRef, !loading);
  (0, _react.useEffect)(() => {
    document.body.classList.remove("search-page");
  }, [location]);
  (0, _react.useEffect)(() => {
    document.body.classList.add("version2");
    return () => document.body.classList.remove("version2");
  }, []);
  (0, _react.useEffect)(() => {
    if (location.state?.successMessage) {
      showSnackbar(location.state.successMessage, "success");
    }
  }, [location.state?.successMessage]);
  (0, _react.useEffect)(() => {
    const fetchStores = async () => {
      setLoading(true);
      try {
        const {
          data
        } = await _axiosClient.default.post("/getStoresHome", {
          viewedStoreIds: (0, _storeRecentlyViewed.getRecentlyViewedStoreIds)()
        });
        setStores(data.stores);
        setCategories(data.categories);
        setReviews(data.reviews);
      } catch (err) {
        console.error("error fetching stores ", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
  }, []);
  return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactHelmetAsync.Helmet, null, /*#__PURE__*/_react.default.createElement("title", null, process.env.REACT_APP_NAME), /*#__PURE__*/_react.default.createElement("meta", {
    name: "description",
    content: "Find nearby salons and book an appointment from home"
  })), loading ? /*#__PURE__*/_react.default.createElement(_SkeletonHome.default, null) : /*#__PURE__*/_react.default.createElement("div", {
    className: "version2",
    ref: rootRef
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-grain-overlay",
    "aria-hidden": "true"
  }), /*#__PURE__*/_react.default.createElement(_Hero.default, {
    categories: categories
  }), /*#__PURE__*/_react.default.createElement(_Marquee.default, null), /*#__PURE__*/_react.default.createElement(_Categories.default, {
    categories: categories
  }), /*#__PURE__*/_react.default.createElement(_HowItWorks.default, null), /*#__PURE__*/_react.default.createElement(_Featured.default, {
    stores: stores.new
  }), /*#__PURE__*/_react.default.createElement(_Offers.default, null), /*#__PURE__*/_react.default.createElement(_Stats.default, null), /*#__PURE__*/_react.default.createElement(_AppShowcase.default, null), /*#__PURE__*/_react.default.createElement(_Testimonials.default, {
    reviews: reviews
  }), /*#__PURE__*/_react.default.createElement(_Professionals.default, null), /*#__PURE__*/_react.default.createElement(_Pricing.default, null), /*#__PURE__*/_react.default.createElement(_Blogs.default, null), /*#__PURE__*/_react.default.createElement(_Cities.default, {
    stores: stores.cityStores
  }), /*#__PURE__*/_react.default.createElement(_Faq.default, null), /*#__PURE__*/_react.default.createElement(_Cta.default, null)));
}
var _default = exports.default = Home;