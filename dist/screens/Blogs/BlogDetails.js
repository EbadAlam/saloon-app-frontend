"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _LinkedIn = _interopRequireDefault(require("@mui/icons-material/LinkedIn"));
var _Facebook = _interopRequireDefault(require("@mui/icons-material/Facebook"));
var _Instagram = _interopRequireDefault(require("@mui/icons-material/Instagram"));
var _X = _interopRequireDefault(require("@mui/icons-material/X"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function BlogDetails() {
  const {
    slug
  } = (0, _reactRouterDom.useParams)();
  const [loading, setLoading] = (0, _react.useState)(true);
  const [blogDetails, setBlogDetails] = (0, _react.useState)({});
  const location = (0, _reactRouterDom.useLocation)();
  (0, _react.useEffect)(() => {
    const fetchBlogDetails = async () => {
      try {
        const {
          data
        } = await _axiosClient.default.get(`/getBlogBySlug/${slug}`);
        setBlogDetails(data.blog);
      } catch (error) {
        console.error('Error fetching blog details :', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogDetails();
  }, [slug]);
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "blog_detail",
    sx: {
      background: 'var(--background-color)',
      minHeight: '100vh',
      paddingBottom: '60px'
    }
  }, loading || !blogDetails ? /*#__PURE__*/_react.default.createElement(_Loader.default, null) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "blog_content"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h1",
    sx: {
      fontFamily: "'Playfair Display', serif !important",
      color: 'var(--dark-text)'
    }
  }, blogDetails.title), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    sx: {
      fontFamily: "'Fredoka', sans-serif !important",
      color: 'var(--muted-text)'
    }
  }, blogDetails.short_description), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "thumbnail",
    sx: {
      borderRadius: '16px',
      overflow: 'hidden',
      mt: 3
    }
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}/${blogDetails.thumbnail}`,
    alt: blogDetails.title,
    style: {
      width: '100%',
      display: 'block'
    }
  })), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "sections"
  }, JSON.parse(blogDetails.sections).map((singleSection, index) => /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "section",
    key: index,
    sx: {
      mt: 4
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2",
    sx: {
      fontFamily: "'Playfair Display', serif !important",
      color: 'var(--dark-text)'
    }
  }, singleSection.heading), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    sx: {
      fontFamily: "'Fredoka', sans-serif !important",
      color: 'var(--dark-text)'
    }
  }, singleSection.content), singleSection.image !== null && singleSection.image ? /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}/${singleSection.image}`,
    alt: singleSection.heading,
    style: {
      borderRadius: '16px'
    }
  }) : ''))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "blog_footer",
    sx: {
      background: '#fff',
      border: '1px solid var(--soft-pink)',
      borderRadius: '16px',
      padding: '24px'
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    sx: {
      fontFamily: "'Fredoka', sans-serif !important",
      color: 'var(--dark-text)'
    }
  }, "Not signed up to ", process.env.REACT_APP_NAME, " yet? Check out what the", " ", /*#__PURE__*/_react.default.createElement("span", {
    style: {
      color: 'var(--primary-color)',
      fontWeight: 600
    }
  }, "world's #1 online booking platform"), " ", "can do for your business."), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    sx: {
      fontFamily: "'Fredoka', sans-serif !important",
      color: 'var(--dark-text)'
    }
  }, "Already signed up?", " ", /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.loginSignup,
    style: {
      color: 'var(--primary-color)',
      textDecoration: 'underline'
    }
  }, "Log in"), " ", "to manage your appointment calendar, payments, and marketing all from one place."), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      mt: 2
    }
  }, JSON.parse(blogDetails.tags).map((singleTag, index) => /*#__PURE__*/_react.default.createElement("span", {
    key: index,
    style: {
      textTransform: 'capitalize',
      fontFamily: "'Fredoka', sans-serif",
      fontSize: '13px',
      color: 'var(--secondary-color)',
      background: 'var(--soft-pink)',
      padding: '4px 12px',
      borderRadius: '999px'
    }
  }, "#", singleTag))))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "blog_share"
  }, /*#__PURE__*/_react.default.createElement("a", {
    className: "share_icon",
    href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`${window.location.origin}${location.pathname}`)}&title=${blogDetails.title}`,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: 'var(--dark-text)'
    }
  }, /*#__PURE__*/_react.default.createElement(_LinkedIn.default, null)), /*#__PURE__*/_react.default.createElement("a", {
    className: "share_icon",
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${window.location.origin}${location.pathname}`)}`,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: 'var(--dark-text)'
    }
  }, /*#__PURE__*/_react.default.createElement(_Facebook.default, null)), /*#__PURE__*/_react.default.createElement("a", {
    className: "share_icon",
    target: "_blank",
    rel: "noopener noreferrer",
    href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(`${window.location.origin}${location.pathname}`)}&text=${blogDetails.title}`,
    style: {
      color: 'var(--dark-text)'
    }
  }, /*#__PURE__*/_react.default.createElement(_X.default, null)))));
}
var _default = exports.default = BlogDetails;