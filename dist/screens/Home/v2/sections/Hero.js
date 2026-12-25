"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../../../routes");
var _SearchBar = _interopRequireDefault(require("../../../../components/SearchBar/SearchBar"));
var _HeroSearch = _interopRequireDefault(require("./HeroSearch"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function Hero({
  categories = []
}) {
  const navigate = (0, _reactRouterDom.useNavigate)();
  const today = new Date().toLocaleDateString("en-CA");
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);
  const handleSubmit = event => {
    event.preventDefault();
    const slug = event.currentTarget.elements.service.value;
    if (slug) navigate(_routes.ROUTES.getCategoryPage(slug));
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "hv2-hero-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-2",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-3",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-6"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#C9A46A",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"
  })), /*#__PURE__*/React.createElement("span", null, "Book beautiful, effortlessly.")), /*#__PURE__*/React.createElement("h1", {
    className: "hv2-font-sans hv2-hero-7"
  }, " ", "Book your salon appointment in", " ", /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-8"
  }, "one tap")), /*#__PURE__*/React.createElement("p", {
    className: "hv2-hero-9"
  }, " ", "Reserve chairs at independent hair ateliers, sunlit facial houses, and quiet restorative spas\u2014with live calendars, transparent pricing, and zero phone tag.", " "), /*#__PURE__*/React.createElement(_HeroSearch.default, null), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-25"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-26"
  }, /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    alt: "Happy Beauty Hub client portrait",
    className: "hv2-hero-27",
    width: "40",
    height: "40"
  }), /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    alt: "Verified Beauty Hub reviewer",
    className: "hv2-hero-27",
    width: "40",
    height: "40"
  }), /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    alt: "Grooming salon client",
    className: "hv2-hero-27",
    width: "40",
    height: "40"
  }), /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80",
    alt: "Spa member portrait",
    className: "hv2-hero-27",
    width: "40",
    height: "40"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-28"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "#C9A46A",
    stroke: "#C9A46A",
    strokeWidth: "1.5",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("polygon", {
    points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
  })), /*#__PURE__*/React.createElement("span", null, "Trusted by thousands of happy clients")), /*#__PURE__*/React.createElement("p", {
    className: "hv2-hero-29"
  }, "4.9 average rating across 42,000+ verified appointments")))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-visual-stage hv2-hero-30",
    id: "hero-visual-stage"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-31"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-glow-orb hv2-hero-glow-orb-1",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-glow-orb hv2-hero-glow-orb-2",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-glow-orb hv2-hero-glow-orb-3",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-tilt-frame hv2-hero-32",
    id: "hero-tilt-frame"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-image-card hv2-hero-33"
  }, /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    alt: "Warm sunlit interior of a luxury hair styling studio",
    className: "hv2-hero-slide hv2-is-active",
    "data-service-label": "Hair & Styling"
  }), /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    alt: "Client enjoying a calming luxury facial skincare treatment",
    className: "hv2-hero-slide",
    "data-service-label": "Skin & Facials"
  }), /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=750&q=80",
    alt: "Minimalist gel manicure service in a boutique nail bar",
    className: "hv2-hero-slide",
    "data-service-label": "Nails & Gel"
  }), /*#__PURE__*/React.createElement("img", {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    alt: "Tranquil spa massage with warm aromatic oils",
    className: "hv2-hero-slide",
    "data-service-label": "Spa & Massage"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-34",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-glass-chip hv2-hero-35",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-36",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("span", {
    id: "hero-service-label",
    className: "hv2-hero-service-label hv2-hero-37"
  }, "Hair & Styling"), /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-38",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-dot hv2-hero-40 hv2-dot-on"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-dot hv2-hero-40"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-dot hv2-hero-40"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-dot hv2-hero-40"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-depth-layer hv2-hero-41",
    "data-depth": "18"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-glass-chip hv2-animate-float-1 hv2-hero-42"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-43",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "22 4 12 14.01 9 11.01"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "hv2-hero-44"
  }, "Booked just now"), /*#__PURE__*/React.createElement("p", {
    className: "hv2-hero-45"
  }, "Silk Blowout \xB7 Maison Aura")))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-depth-layer hv2-hero-46",
    "data-depth": "24"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-glass-chip hv2-animate-float-2 hv2-hero-47"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "#C9A46A",
    stroke: "#C9A46A",
    strokeWidth: "1.5",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("polygon", {
    points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
  })), /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-44"
  }, "4.9 rating"))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-hero-depth-layer hv2-hero-48",
    "data-depth": "14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-glass-chip hv2-animate-float-3 hv2-hero-49"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-50",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-51"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hv2-hero-52"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "hv2-hero-53"
  }, "Next slot"), /*#__PURE__*/React.createElement("p", {
    className: "hv2-hero-44"
  }, "Today 4:30 PM"))))))));
}
var _default = exports.default = Hero;