"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _reactRouterDom = require("react-router-dom");
var _axiosClient = _interopRequireDefault(require("../../../../axios-client"));
var _Layout = _interopRequireDefault(require("../../Layout/Layout"));
var _Loader = _interopRequireDefault(require("../../../Loader/Loader"));
var _BackButton = _interopRequireDefault(require("../../../BackButton/BackButton"));
var _routes = require("../../../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const S = {
  page: {
    padding: '24px',
    background: '#f5f4f0',
    minHeight: '100vh'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '24px'
  },
  title: {
    fontSize: '20px',
    fontWeight: 600,
    color: '#1a1a2e',
    margin: 0
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  card: {
    background: '#fff',
    borderRadius: '12px',
    border: '0.5px solid #e0dfd8',
    overflow: 'hidden',
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '13px',
    minWidth: '1150px'
  },
  th: {
    padding: '12px 14px',
    textAlign: 'left',
    color: '#888',
    fontWeight: 500,
    fontSize: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    borderBottom: '1px solid #f0efe8',
    whiteSpace: 'nowrap'
  },
  td: {
    padding: '12px 14px',
    color: '#1a1a2e',
    fontSize: '13px',
    borderBottom: '0.5px solid #f5f4f0',
    verticalAlign: 'middle'
  },
  tdNum: {
    padding: '12px 14px',
    color: '#aaa',
    fontSize: '12px',
    borderBottom: '0.5px solid #f5f4f0'
  },
  linkText: {
    color: '#1a1a2e',
    fontSize: '13px',
    fontWeight: 500,
    textDecoration: 'underline'
  },
  statusText: {
    fontWeight: 600,
    fontSize: '12px',
    textTransform: 'capitalize'
  },
  typeBadge: {
    display: 'inline-block',
    padding: '3px 10px',
    borderRadius: '999px',
    fontSize: '11px',
    fontWeight: 500,
    textTransform: 'capitalize'
  }
};
function MasterBookingsPage() {
  const [loading, setLoading] = (0, _react.useState)(true);
  const [bookings, setBookings] = (0, _react.useState)([]);
  const [pagination, setPagination] = (0, _react.useState)({
    current_page: 1,
    last_page: 1,
    total: 0
  });
  (0, _react.useEffect)(() => {
    fetchBookings();
  }, []);
  const fetchBookings = async (page = 1) => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getAllBookings?page=${page}`);
      setBookings(data.bookings.data);
      setPagination({
        current_page: data.bookings.current_page,
        last_page: data.bookings.last_page,
        total: data.bookings.total
      });
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setLoading(false);
    }
  };
  const handlePageChange = (e, page) => {
    fetchBookings(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("h5", {
    style: S.title
  }, "Bookings"), /*#__PURE__*/_react.default.createElement("div", {
    style: S.headerActions
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.card
  }, /*#__PURE__*/_react.default.createElement("table", {
    style: S.table
  }, /*#__PURE__*/_react.default.createElement("thead", null, /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "#"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Store name"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Username"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Type"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Service / Bundle name"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Service Category"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "ETA"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Date"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Time"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Worker"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Status"))), /*#__PURE__*/_react.default.createElement("tbody", null, bookings && bookings.length > 0 ? bookings.map((booking, index) => {
    const isBundle = !!booking.bundle;
    const bookedItem = isBundle ? booking.bundle : booking.service;
    return /*#__PURE__*/_react.default.createElement("tr", {
      key: index + 1,
      style: {
        background: index % 2 === 0 ? '#fff' : '#fafaf8'
      }
    }, /*#__PURE__*/_react.default.createElement("td", {
      style: S.tdNum
    }, index + 1), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      to: _routes.ROUTES.getStoreFrontPage(booking.store?.slug),
      target: "_blank",
      rel: "noopener noreferrer",
      style: S.linkText
    }, booking.store?.title)), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      to: _routes.ROUTES.masterAdminUsers,
      state: {
        highlightId: booking.user?.id
      },
      style: S.linkText
    }, booking.user?.username)), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, /*#__PURE__*/_react.default.createElement("span", {
      style: {
        ...S.typeBadge,
        background: isBundle ? '#efe6f7' : '#f0efe8',
        color: isBundle ? '#5b2c8a' : '#555'
      }
    }, isBundle ? 'Bundle' : 'Service')), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, isBundle ? /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      to: _routes.ROUTES.masterAdminBundles,
      state: {
        highlightId: booking.bundle?.id
      },
      style: S.linkText
    }, booking.bundle?.title) : /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      to: _routes.ROUTES.masterAdminServices,
      state: {
        highlightId: booking.service?.id
      },
      style: S.linkText
    }, booking.service?.title)), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, isBundle ? '-' : /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      to: _routes.ROUTES.masterAdminServicesCategories,
      state: {
        highlightId: booking.service?.category?.id
      },
      style: S.linkText
    }, booking.service?.category?.title)), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, bookedItem?.eta ?? '-'), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, booking.booking_date), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, booking.booking_time), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, booking.worker?.username ? /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      to: _routes.ROUTES.masterAdminUsers,
      state: {
        highlightId: booking.worker?.id
      },
      style: S.linkText
    }, booking.worker?.username) : '-'), /*#__PURE__*/_react.default.createElement("td", {
      style: S.td
    }, /*#__PURE__*/_react.default.createElement("span", {
      style: {
        ...S.statusText,
        color: booking.status === 'pending' ? '#a15c00' : booking.status == 'completed' ? '#27500a' : '#791f1f'
      }
    }, booking.status)));
  }) : /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("td", {
    colSpan: 11,
    style: {
      ...S.td,
      textAlign: 'center',
      color: '#aaa',
      padding: '32px'
    }
  }, "No Bookings"))))), /*#__PURE__*/_react.default.createElement("div", {
    style: {
      marginTop: '16px'
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Pagination, {
    count: pagination.last_page,
    page: pagination.current_page,
    onChange: handlePageChange,
    color: "primary",
    shape: "rounded"
  }))));
}
var _default = exports.default = MasterBookingsPage;