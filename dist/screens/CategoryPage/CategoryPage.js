"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _routes = require("../../routes");
var _StarRating = _interopRequireDefault(require("../../components/StarRating/StarRating"));
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _StoreCard = _interopRequireDefault(require("../../components/StoreCard/StoreCard"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function CategoryPage() {
  const {
    slug
  } = (0, _reactRouterDom.useParams)();
  const [stores, setStores] = (0, _react.useState)([]);
  const [loading, setLoading] = (0, _react.useState)(false);
  const [categoryName, setCategoryName] = (0, _react.useState)("All Categories");
  const [pagination, setPagination] = (0, _react.useState)({
    current_page: 1,
    last_page: 1,
    total: 0
  });
  (0, _react.useEffect)(() => {
    fetchStores();
  }, [slug]);
  const fetchStores = async (page = 1) => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`getStoresByCategory/${slug}?page=${page}`);
      setStores(data.stores.data);
      setCategoryName(data.category_name);
      setPagination({
        current_page: data.stores.current_page,
        last_page: data.stores.last_page,
        total: data.stores.total
      });
    } catch (error) {
      console.error("Error fetching stores by category");
    } finally {
      setLoading(false);
    }
  };
  const handlePageChange = (e, page) => {
    fetchStores(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  const calculateAverageRating = (reviews = []) => {
    const total = reviews.reduce((sum, r) => sum + parseFloat(r.rating || 0), 0);
    return reviews.length > 0 ? (total / reviews.length).toFixed(1) : "N/A";
  };
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "category_page"
  }, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), stores.length > 0 ? /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "stores_section trending_stores"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: {
      fontSize: "32px",
      fontFamily: "Barlow",
      fontWeight: "600",
      color: "#333333",
      textAlign: "center"
    }
  }, categoryName), /*#__PURE__*/_react.default.createElement("hr", null), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "stores"
  }, stores.map(singleStore => /*#__PURE__*/_react.default.createElement(_StoreCard.default, {
    storeDetails: singleStore
  }))))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "pagination_box"
  }, /*#__PURE__*/_react.default.createElement(_material.Pagination, {
    count: pagination.last_page,
    page: pagination.current_page,
    onChange: handlePageChange,
    color: "primary",
    shape: "rounded"
  }))) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "no_data"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h4"
  }, "No data found")));
}
var _default = exports.default = CategoryPage;