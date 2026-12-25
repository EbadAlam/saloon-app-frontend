"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _reactSlick = _interopRequireDefault(require("react-slick"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CustomGallery = ({
  images = [],
  thumbnail = null,
  slug
}) => {
  const allImages = thumbnail ? [{
    image: thumbnail
  }, ...images] : images;
  const count = allImages.length;
  const [viewAllOpen, setViewAllOpen] = (0, _react.useState)(false);
  const theme = (0, _material.useTheme)();
  const isMobile = (0, _material.useMediaQuery)(theme.breakpoints.down('sm'));
  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false
  };
  if (isMobile) {
    return /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_reactSlick.default, _extends({}, sliderSettings, {
      infinite: allImages.length > 1,
      arrows: allImages.length > 1,
      dots: allImages.length > 1
    }), allImages.map((imgObj, idx) => /*#__PURE__*/_react.default.createElement(_material.Box, {
      key: idx
    }, /*#__PURE__*/_react.default.createElement("img", {
      src: `${process.env.REACT_APP_IMG_URL}${imgObj.image}`,
      alt: `Slide ${idx}`,
      style: {
        width: '100%',
        height: 300,
        objectFit: 'cover'
      }
    })))));
  }
  const visibleImages = count > 3 ? allImages.slice(0, 3) : allImages;
  return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      display: 'grid',
      gap: 2,
      ...(visibleImages.length === 3 && {
        gridTemplateColumns: '1fr 1fr',
        gridTemplateRows: 'repeat(2, 1fr)'
      })
    }
  }, visibleImages.length === 3 && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreGalleryPage(slug),
    state: {
      gallery: allImages
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      gridRow: '1 / span 2',
      gridColumn: '1 / 2',
      overflow: 'hidden',
      borderRadius: 2,
      position: 'relative'
    },
    className: "gallery_img"
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${visibleImages[0].image}`,
    alt: "Gallery 1",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }))), [1, 2].map(i => /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreGalleryPage(slug),
    state: {
      gallery: allImages
    },
    key: i
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      borderRadius: 2,
      overflow: 'hidden',
      position: 'relative'
    },
    className: "gallery_img"
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${visibleImages[i].image}`,
    alt: `Gallery ${i + 1}`,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), i === 2 && count > 3 && /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "view-all-btn"
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreGalleryPage(slug),
    state: {
      gallery: allImages
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "contained",
    size: "small"
  }, "See all images"))))))), visibleImages.length === 2 && /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      display: 'flex',
      gap: 2
    }
  }, visibleImages.map((src, idx) => /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreGalleryPage(slug),
    state: {
      gallery: allImages
    },
    key: idx
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      flex: 1,
      borderRadius: 2,
      overflow: 'hidden',
      position: 'relative'
    },
    className: "gallery_img"
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${src.image}`,
    alt: `Gallery ${idx}`,
    style: {
      width: '100%',
      height: 200,
      objectFit: 'cover'
    }
  }))))), visibleImages.length === 1 && /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreGalleryPage(slug),
    state: {
      gallery: allImages
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      borderRadius: 2,
      overflow: 'hidden',
      position: 'relative'
    },
    className: "gallery_img"
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${visibleImages[0].image}`,
    alt: "Gallery single",
    style: {
      width: '100%',
      height: 300,
      objectFit: 'cover'
    }
  })))), /*#__PURE__*/_react.default.createElement(_material.Modal, {
    open: viewAllOpen,
    onClose: () => setViewAllOpen(false)
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      p: 4,
      bgcolor: 'background.paper',
      m: 'auto',
      mt: 10,
      maxWidth: '80%',
      borderRadius: 2,
      maxHeight: '80vh',
      overflowY: 'auto'
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
      gap: 2
    }
  }, allImages.map((src, idx) => /*#__PURE__*/_react.default.createElement(_material.Box, {
    key: idx,
    sx: {
      borderRadius: 2,
      overflow: 'hidden',
      position: 'relative'
    }
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${src.image}`,
    alt: `Gallery ${idx}`,
    style: {
      width: '100%',
      height: 150,
      objectFit: 'cover'
    }
  })))))));
};
var _default = exports.default = CustomGallery;