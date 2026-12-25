"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _StarRating = _interopRequireDefault(require("../../../../components/StarRating/StarRating"));
var _DummyImage = _interopRequireDefault(require("../../../../components/DummyImage/DummyImage"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function Testimonials({
  reviews
}) {
  if (!reviews?.length) return null;
  return /*#__PURE__*/React.createElement("section", {
    className: "hv2-ambient-section hv2-testimonials-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-section-cursor-glow",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-layer",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-item",
    style: {
      top: "3%",
      left: "5%"
    },
    "data-decor-depth": "0.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-float hv2-decor-anim-a"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-orb hv2-testimonials-2",
    style: {
      background: "var(--hv2-color-gold)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-item",
    style: {
      top: "4%",
      right: "6%"
    },
    "data-decor-depth": "0.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-float hv2-decor-anim-b"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-orb hv2-testimonials-2",
    style: {
      background: "var(--hv2-color-rose)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-item",
    style: {
      top: "7%",
      left: "11%"
    },
    "data-decor-depth": "1.05"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-float hv2-decor-anim-c hv2-side-decor-icon hv2-tone-rose"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "40",
    height: "40",
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.35",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "16",
    r: "2.6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 13.4C14 8.5 14 5.5 16 5.5s2 3 0 7.9Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 18.6c2 4.9 2 7.9 0 7.9s-2-3 0-7.9Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13.4 16C8.5 14 5.5 14 5.5 16s3 2 7.9 0Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18.6 16c4.9-2 7.9-2 7.9 0s-3 2-7.9 0Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14.2 14.2c-4.4-2.8-6.4-4.8-5-6.2s3.4.6 6.2 5Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M17.8 17.8c4.4 2.8 6.4 4.8 5 6.2s-3.4-.6-6.2-5Z"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-item",
    style: {
      top: "6%",
      right: "12%"
    },
    "data-decor-depth": "1.1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-float hv2-decor-anim-a hv2-side-decor-icon"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "38",
    height: "38",
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.35",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "16",
    cy: "12",
    rx: "7.5",
    ry: "9"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "16",
    cy: "12",
    rx: "5",
    ry: "6.2",
    opacity: "0.6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14.2 21h3.6l-.8 7a1 1 0 0 1-2 0l-.8-7Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13.5 9.5l2-2"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-item",
    style: {
      top: "13%",
      left: "20%"
    },
    "data-decor-depth": "0.9"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-float hv2-decor-anim-spin hv2-side-decor-icon hv2-tone-gold"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.35",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2L12 2.5Z"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-item",
    style: {
      top: "12%",
      right: "21%"
    },
    "data-decor-depth": "0.9"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-side-decor-float hv2-decor-anim-b hv2-side-decor-icon hv2-tone-rose"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.35",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2L12 2.5Z"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "hv2-howitworks-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hv2-reveal hv2-howitworks-5"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hv2-categories-3"
  }, "Customer Reviews"), /*#__PURE__*/React.createElement("h2", {
    className: "hv2-font-sans hv2-categories-4"
  }, " ", "What our customers say", " ")), /*#__PURE__*/React.createElement("div", {
    className: "hv2-masonry-wall hv2-testimonials-3"
  }, reviews.slice(0, 6).map((item, index) => {
    const info = item.reviewer?.user_info || {};
    const image = info.profile_image && info.signup_platform === "manual" ? `${process.env.REACT_APP_IMG_URL}/${info.profile_image}` : info.profile_image;
    return /*#__PURE__*/React.createElement("article", {
      key: item.id ?? index,
      className: "hv2-scrapbook-card hv2-reveal hv2-testimonials-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hv2-testimonials-5"
    }, /*#__PURE__*/React.createElement(_StarRating.default, {
      rating: item.rating,
      size: "large",
      color: "gold"
    })), /*#__PURE__*/React.createElement("p", {
      className: "hv2-font-display hv2-testimonials-6"
    }, item.review), /*#__PURE__*/React.createElement("div", {
      className: "hv2-testimonials-7"
    }, image ? /*#__PURE__*/React.createElement("img", {
      src: image,
      alt: "",
      className: "hv2-testimonials-8"
    }) : /*#__PURE__*/React.createElement(_DummyImage.default, {
      username: item.reviewer?.username
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
      className: "hv2-featured-16"
    }, item.reviewer?.username), /*#__PURE__*/React.createElement("p", {
      className: "hv2-hero-29"
    }, info.city))));
  }))));
}
var _default = exports.default = Testimonials;