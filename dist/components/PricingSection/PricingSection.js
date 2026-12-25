"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
require("./PricingSection.scss");
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _SnackBarContext = require("../../contexts/SnackBarContext");
var _AuthContext = require("../../contexts/AuthContext");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _Loader = _interopRequireDefault(require("../Loader/Loader"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function PricingSection() {
  const [loading, setLoading] = (0, _react.useState)(false);
  const [pricings, setPricings] = (0, _react.useState)([]);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const {
    user,
    token
  } = (0, _AuthContext.useAuth)();
  const navigate = (0, _reactRouterDom.useNavigate)();
  (0, _react.useEffect)(() => {
    const fetchPricings = async () => {
      setLoading(true);
      try {
        const {
          data
        } = await _axiosClient.default.get("/getMembershipPlans");
        setPricings(data.membershipPlans);
      } catch (err) {
        console.log("error fetchings pricings", err);
        showSnackbar("An error occured, please try again later", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchPricings();
  }, []);
  const activatePlan = async planId => {
    try {
      const {
        data
      } = await _axiosClient.default.post("/activateMembershipPlan", {
        plan_id: planId
      });
      showSnackbar(data.message, "success");
    } catch (err) {
      showSnackbar(err.response?.data?.message || "Failed to activate plan", "error");
    }
  };
  const handleGetStarted = planId => {
    if (!user || !token) {
      showSnackbar("Please sign in as a professional to activate a plan", "info");
      navigate(_routes.ROUTES.ownerLogin, {
        state: {
          redirectTo: _routes.ROUTES.adminDashboard,
          activatePlanId: planId
        }
      });
      return;
    }
    activatePlan(planId);
  };
  const orderedPricings = (0, _react.useMemo)(() => {
    if (pricings.length === 0) return pricings;
    const popularIndex = pricings.findIndex(p => p.is_popular);
    if (popularIndex === -1) return pricings;
    const rest = pricings.filter(p => !p.is_popular);
    const popular = pricings[popularIndex];
    const middle = Math.floor(rest.length / 2);
    return [...rest.slice(0, middle), popular, ...rest.slice(middle)];
  }, [pricings]);
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "pricing-section"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "container"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "headings"
  }, /*#__PURE__*/_react.default.createElement("h4", {
    className: "sub_heading"
  }, "Pricing Plans"), /*#__PURE__*/_react.default.createElement("h2", {
    className: "heading"
  }, "Simple plans for every salon")), loading ? /*#__PURE__*/_react.default.createElement(_Loader.default, null) : /*#__PURE__*/_react.default.createElement("div", {
    className: "pricing-plans"
  }, orderedPricings.map(plan => {
    const isComingSoon = plan.is_active !== true;
    return /*#__PURE__*/_react.default.createElement("div", {
      className: `plan ${plan.is_popular ? "popular" : ""}`,
      key: plan.id
    }, isComingSoon && /*#__PURE__*/_react.default.createElement("div", {
      className: "coming-soon-overlay"
    }, /*#__PURE__*/_react.default.createElement("p", null, "Coming Soon")), plan.is_popular ? /*#__PURE__*/_react.default.createElement("span", {
      className: "badge"
    }, "Most Popular") : null, /*#__PURE__*/_react.default.createElement("div", {
      className: "plan-header"
    }, /*#__PURE__*/_react.default.createElement("h4", {
      className: "plan-title"
    }, plan.name)), /*#__PURE__*/_react.default.createElement("div", {
      className: `plan-body ${isComingSoon ? "blur" : ""}`
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "plan-price"
    }, /*#__PURE__*/_react.default.createElement("h3", {
      className: "price"
    }, "PKR ", Number(parseInt(plan.price, 10)).toLocaleString("en-PK")), /*#__PURE__*/_react.default.createElement("p", {
      className: "billing-cycle"
    }, plan.billing_interval === "free" ? "forever" : `/${plan.billing_interval}`)), /*#__PURE__*/_react.default.createElement("p", {
      className: "plan-desc"
    }, plan.description), /*#__PURE__*/_react.default.createElement("div", {
      className: "plan-features"
    }, /*#__PURE__*/_react.default.createElement("ul", {
      className: "features-list"
    }, plan.features.map((feature, index) => /*#__PURE__*/_react.default.createElement("li", {
      key: index
    }, feature)))), /*#__PURE__*/_react.default.createElement("button", {
      type: "button",
      onClick: () => handleGetStarted(plan.id),
      className: "get-started",
      disabled: isComingSoon
    }, "Choose ", plan.name)));
  }))));
}
var _default = exports.default = PricingSection;