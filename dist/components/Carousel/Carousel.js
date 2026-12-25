"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _Star = _interopRequireDefault(require("@mui/icons-material/Star"));
var _RoomOutlined = _interopRequireDefault(require("@mui/icons-material/RoomOutlined"));
var _reactRouterDom = require("react-router-dom");
var _reactSlick = _interopRequireDefault(require("react-slick"));
var _ArrowForwardIos = _interopRequireDefault(require("@mui/icons-material/ArrowForwardIos"));
var _ArrowBackIos = _interopRequireDefault(require("@mui/icons-material/ArrowBackIos"));
var _routes = require("../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Carousel({
  stores = []
}) {
  const calculateAverageRating = (reviews = []) => {
    const total = reviews.reduce((sum, r) => sum + parseFloat(r.rating || 0), 0);
    return reviews.length > 0 ? (total / reviews.length).toFixed(1) : "N/A";
  };
  const [loadedImages, setLoadedImages] = (0, _react.useState)({});
  const handleImageLoad = index => {
    setLoadedImages(prev => ({
      ...prev,
      [index]: true
    }));
  };
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    nextArrow: /*#__PURE__*/_react.default.createElement(NextArrow, null),
    prevArrow: /*#__PURE__*/_react.default.createElement(PrevArrow, null),
    responsive: [{
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1
      }
    }, {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true
      }
    }, {
      breakpoint: 480,
      settings: {
        slidesToShow: 1.2,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true
      }
    }]
  };
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "carousel mt-5"
  }, /*#__PURE__*/_react.default.createElement(_reactSlick.default, _extends({}, settings, {
    className: stores.length <= 2 ? "slider-start" : ""
  }), stores && stores.filter(store => store.status === "active" && store.is_active_by_admin == 1).map(singleStore => {
    const averageRating = calculateAverageRating(singleStore.reviews);
    return /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      style: {
        display: "block"
      },
      to: _routes.ROUTES.getStoreFrontPage(singleStore.slug)
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "singleSlide",
      sx: {
        marginRight: "25px"
      }
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "lsideImg",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      sx: {
        overflow: "hidden"
        // height: "330px",
        // borderRadius: "10px 10px 0px 0px",
      }
    }, !loadedImages[singleStore.id] && /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "image-loader"
    }, /*#__PURE__*/_react.default.createElement(_material.CircularProgress, {
      color: "white"
    })), /*#__PURE__*/_react.default.createElement("img", {
      src: `${process.env.REACT_APP_IMG_URL}${singleStore.thumbnail}`,
      alt: "",
      onLoad: () => handleImageLoad(singleStore.id),
      onError: () => handleImageLoad(singleStore.id)
    })), /*#__PURE__*/_react.default.createElement(_material.Box, {
      display: "flex",
      flexDirection: "column",
      gap: "0px",
      className: "slideInfo",
      sx: {
        background: "white",
        borderRadius: "0px 0px 10px 10px",
        padding: "15px 0px"
      }
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "titleRating",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "title"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h4",
      sx: {
        fontSize: "18px",
        fontFamily: "Barlow",
        textTransform: "capitalize"
      }
    }, singleStore.title)), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "rating",
      display: "flex",
      alignItems: "center",
      gap: "3px"
    }, /*#__PURE__*/_react.default.createElement(_Star.default, {
      fontSize: "small",
      sx: {
        color: "gold"
      }
    }), /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h4",
      sx: {
        fontSize: "16px",
        fontFamily: "Barlow"
      }
    }, averageRating))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "address",
      display: "flex",
      alignItems: "center"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: "14px",
        fontFamily: "Barlow",
        color: "#333333",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
        overflow: "hidden"
      }
    }, singleStore.address)), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "storeType",
      sx: {
        border: "1px solid #D7D7D7",
        borderRadius: "10px",
        width: "50%",
        margin: "0 auto",
        padding: "8px"
      },
      textAlign: "center"
    }), /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: "14px",
        fontFamily: "Barlow",
        color: "#333333"
      }
    }, singleStore.type || "Saloon", " \u2022", " ", singleStore.reviews.length == 1 ? `${singleStore.reviews.length} Reviews` : `${singleStore.reviews.length} Review`)))));
  })));
}
var _default = exports.default = Carousel;
const PrevArrow = ({
  className,
  style,
  onClick
}) => /*#__PURE__*/_react.default.createElement(_material.IconButton, {
  className: "arrow-prev-custom",
  onClick: onClick,
  sx: {
    backgroundColor: "#fff",
    color: "black",
    transition: "all 0.3s ease",
    "&:hover": {
      color: "black",
      backgroundColor: "#dbdbdb"
    },
    position: "absolute",
    left: "-50px",
    top: "28%",
    zIndex: 1,
    borderRadius: "20px",
    rotate: "180deg",
    border: "1px solid #dbdbdb",
    width: "40px",
    height: "40px"
  }
}, /*#__PURE__*/_react.default.createElement(_ArrowForwardIos.default, null));
const NextArrow = ({
  className,
  style,
  onClick
}) => /*#__PURE__*/_react.default.createElement(_material.IconButton, {
  className: "arrow-next-custom",
  onClick: onClick,
  sx: {
    backgroundColor: "#fff",
    color: "black",
    transition: "all 0.3s ease",
    "&:hover": {
      color: "black",
      backgroundColor: "#dbdbdb"
    },
    position: "absolute",
    right: "-30px",
    top: "28%",
    zIndex: 1,
    borderRadius: "20px",
    border: "1px solid #dbdbdb",
    width: "40px",
    height: "40px"
  }
}, /*#__PURE__*/_react.default.createElement(_ArrowForwardIos.default, null));