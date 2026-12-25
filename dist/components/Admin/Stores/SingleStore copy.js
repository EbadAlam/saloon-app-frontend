"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _Layout = _interopRequireDefault(require("../Layout/Layout"));
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _Cards = _interopRequireDefault(require("../Cards/Cards"));
var _BackButton = _interopRequireDefault(require("../../BackButton/BackButton"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function SingleStore() {
  const {
    storeId
  } = (0, _reactRouterDom.useParams)();
  const [storeData, setStoreData] = (0, _react.useState)({});
  const [loading, setLoading] = (0, _react.useState)(true);
  (0, _react.useEffect)(() => {
    const fetchStoreDetails = async () => {
      try {
        const {
          data
        } = await _axiosClient.default.get(`/getStoreDetails/${storeId}`);
        setStoreData(data.storeDetails);
        setLoading(false);
      } catch (error) {
        console.error('error fetching store details: ', error);
      }
    };
    fetchStoreDetails();
  }, [storeId]);
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, /*#__PURE__*/_react.default.createElement("div", {
    className: "container-fluid dashboard-content"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    justifyContent: "end"
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "vendorSingleStorePage mt-4"
  }, loading ? /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "rectangular",
    width: "50%",
    height: 400
  }) : /*#__PURE__*/_react.default.createElement(_Cards.default, {
    storeData: storeData
  }))));
}
var _default = exports.default = SingleStore;