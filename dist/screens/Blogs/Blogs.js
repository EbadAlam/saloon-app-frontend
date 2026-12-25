"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _Box = _interopRequireDefault(require("@mui/material/Box"));
var _Typography = _interopRequireDefault(require("@mui/material/Typography"));
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _Pagination = _interopRequireDefault(require("@mui/material/Pagination"));
var _WordLimitedText = _interopRequireDefault(require("../../components/WordLimitedText/WordLimitedText"));
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function Blogs() {
  const tags = ['All Topics', 'Meet the Partners', `${process.env.REACT_APP_NAME} Features`, `${process.env.REACT_APP_NAME} News`, 'Business Tips'];
  const [selectedTag, setSelectedTag] = (0, _react.useState)('All Topics');
  const [loading, setLoading] = (0, _react.useState)(true);
  const [blogs, setBlogs] = (0, _react.useState)([]);
  const [pagination, setPagination] = (0, _react.useState)({
    current_page: 1,
    last_page: 1,
    total: 0
  });
  const handlePageChange = (e, page) => {
    fetchBlogs(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  const fetchBlogs = async (page = 1) => {
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getBlogs?page=${page}`);
      setBlogs(data.blogs.data);
      setPagination({
        current_page: data.blogs.current_page,
        last_page: data.blogs.last_page,
        total: data.blogs.total
      });
    } catch (error) {
      console.error('error fetching blogs', error);
    } finally {
      setLoading(false);
    }
  };
  (0, _react.useEffect)(() => {
    fetchBlogs();
  }, []);
  const filteredBlogs = blogs.filter(blog => {
    if (blog.status !== 'published') return false;
    if (selectedTag === 'All Topics') return true;
    let blogTags = [];
    try {
      blogTags = typeof blog.tags === "string" ? JSON.parse(blog.tags) : blog.tags || [];
    } catch (e) {
      console.error("Invalid tags format:", blog.tags);
    }
    return blogTags.some(tag => tag.trim().toLowerCase() === selectedTag.toLowerCase());
  });
  return /*#__PURE__*/_react.default.createElement(_Box.default, {
    className: "blogs_main",
    sx: {
      background: 'var(--background-color)',
      minHeight: '100vh',
      paddingBottom: '60px'
    }
  }, /*#__PURE__*/_react.default.createElement(_Box.default, {
    className: "container p-t-100"
  }, /*#__PURE__*/_react.default.createElement(_Typography.default, {
    variant: "h1",
    textAlign: "center",
    sx: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 600,
      color: 'var(--dark-text)',
      fontSize: {
        xs: '34px',
        md: '52px'
      }
    }
  }, "Latest news on ", process.env.REACT_APP_NAME), /*#__PURE__*/_react.default.createElement(_Box.default, {
    className: "categories m-t-20",
    sx: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '10px'
    }
  }, tags.map(singleTag => /*#__PURE__*/_react.default.createElement(_Box.default, {
    key: singleTag,
    className: `category ${selectedTag == singleTag ? 'active' : ''}`,
    onClick: () => setSelectedTag(singleTag),
    sx: {
      padding: '8px 18px',
      borderRadius: '20px',
      border: '1px solid var(--soft-pink)',
      cursor: 'pointer',
      background: selectedTag == singleTag ? 'var(--primary-color)' : '#fff',
      transition: 'all 0.3s ease',
      '&:hover': {
        background: selectedTag == singleTag ? 'var(--primary-color)' : 'rgba(212, 163, 115, 0.1)'
      }
    }
  }, /*#__PURE__*/_react.default.createElement(_Typography.default, {
    variant: "h4",
    textAlign: "center",
    sx: {
      fontFamily: "'Fredoka', sans-serif",
      fontSize: '15px',
      fontWeight: 500,
      color: selectedTag == singleTag ? '#fff' : 'var(--dark-text)'
    }
  }, singleTag)))), loading ? /*#__PURE__*/_react.default.createElement(_Loader.default, null) : /*#__PURE__*/_react.default.createElement(_Box.default, {
    className: `blogs m-t-20 flexStart`
  }, filteredBlogs && filteredBlogs.length > 0 ? filteredBlogs.filter(blog => blog.status == 'published').map(singleBlog => /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    key: singleBlog.id || singleBlog.slug,
    className: "blog",
    to: _routes.ROUTES.getBlogPage(singleBlog.slug),
    style: {
      textDecoration: 'none'
    }
  }, /*#__PURE__*/_react.default.createElement(_Box.default, {
    sx: {
      background: '#fff',
      borderRadius: '16px',
      border: '1px solid var(--soft-pink)',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      height: '100%',
      '&:hover': {
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
        transform: 'translateY(-4px)'
      }
    }
  }, /*#__PURE__*/_react.default.createElement(_Box.default, {
    className: "blog_img",
    sx: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}/${singleBlog.thumbnail}`,
    alt: "",
    style: {
      width: '100%',
      display: 'block'
    }
  })), /*#__PURE__*/_react.default.createElement(_Box.default, {
    className: "blog_content",
    sx: {
      padding: '18px'
    }
  }, /*#__PURE__*/_react.default.createElement(_Typography.default, {
    variant: "h5",
    sx: {
      fontFamily: "'Fredoka', sans-serif",
      fontSize: '13px',
      color: 'var(--secondary-color)',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.04em'
    }
  }, singleBlog.category), /*#__PURE__*/_react.default.createElement(_Typography.default, {
    variant: "h3",
    sx: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '22px',
      color: 'var(--dark-text)',
      mt: '4px'
    }
  }, singleBlog.title), /*#__PURE__*/_react.default.createElement(_Box.default, {
    sx: {
      fontFamily: "'Fredoka', sans-serif",
      fontSize: '15px',
      color: 'var(--muted-text)',
      mt: '6px'
    }
  }, /*#__PURE__*/_react.default.createElement(_WordLimitedText.default, {
    text: singleBlog.short_description,
    wordLimit: 30
  })), /*#__PURE__*/_react.default.createElement(_Typography.default, {
    variant: "h4",
    sx: {
      fontFamily: "'Fredoka', sans-serif",
      fontSize: '13px',
      color: 'var(--muted-text)',
      mt: '10px'
    }
  }, "By ", process.env.REACT_APP_NAME, " on ", " ", new Date(singleBlog.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })))))) : /*#__PURE__*/_react.default.createElement(_Typography.default, {
    variant: "h4",
    sx: {
      fontFamily: "'Fredoka', sans-serif",
      color: 'var(--muted-text)',
      textAlign: 'center',
      width: '100%'
    }
  }, "No Blogs")), /*#__PURE__*/_react.default.createElement(_Box.default, {
    className: "blogs_pagination",
    sx: {
      '& .MuiPaginationItem-root': {
        fontFamily: "'Fredoka', sans-serif",
        color: 'var(--dark-text)'
      },
      '& .MuiPaginationItem-root.Mui-selected': {
        background: 'var(--primary-color) !important',
        color: '#fff'
      }
    }
  }, /*#__PURE__*/_react.default.createElement(_Pagination.default, {
    count: pagination.last_page,
    page: pagination.current_page,
    onChange: handlePageChange,
    color: "primary",
    shape: "rounded"
  }))));
}
var _default = exports.default = Blogs;