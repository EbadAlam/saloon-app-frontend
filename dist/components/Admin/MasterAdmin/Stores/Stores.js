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
var _ActiveDeactiveSwitch = _interopRequireDefault(require("../../../ActiveDeactiveSwitch/ActiveDeactiveSwitch"));
var _ActiveDeactiveSwitchMaster = _interopRequireDefault(require("../../../ActiveDeactiveSwitch/ActiveDeactiveSwitchMaster"));
var _DeleteButton = _interopRequireDefault(require("../../../DeleteButton/DeleteButton"));
var _routes = require("../../../../routes");
var _SnackBarContext = require("../../../../contexts/SnackBarContext");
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
    minWidth: '1200px'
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
  thumbnail: {
    width: '80px',
    height: '54px',
    objectFit: 'cover',
    borderRadius: '8px'
  }
};
function MasterStoresPage() {
  const [loading, setLoading] = (0, _react.useState)(true);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [stores, setStores] = (0, _react.useState)([]);
  const [alertMessage, setAlertMessage] = (0, _react.useState)('');
  const [alertMessageType, setAlertMessageType] = (0, _react.useState)('');
  const [pagination, setPagination] = (0, _react.useState)({
    current_page: 1,
    last_page: 1,
    total: 0
  });
  (0, _react.useEffect)(() => {
    fetchStores();
  }, []);
  const fetchStores = async (page = 1) => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getAllStores?page=${page}`);
      setStores(data.stores.data);
      setPagination({
        current_page: data.stores.current_page,
        last_page: data.stores.last_page,
        total: data.stores.total
      });
    } catch (error) {
      console.error('Failed to fetch stores:', error);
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
  const handleStatusChange = (newStatus, fetch = true) => {
    setAlertMessage(newStatus.message);
    if (newStatus.success) {
      setAlertMessageType('success');
    } else {
      setAlertMessageType('error');
    }
    if (fetch) {
      fetchStores();
    }
    const timer = setTimeout(() => {
      setAlertMessage('');
      setAlertMessageType('');
    }, 3000);
    return () => clearTimeout(timer);
  };
  (0, _react.useEffect)(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, alertMessageType);
    }
  }, [alertMessage]);
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("h5", {
    style: S.title
  }, "Stores"), /*#__PURE__*/_react.default.createElement("div", {
    style: S.headerActions
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.card
  }, /*#__PURE__*/_react.default.createElement("table", {
    style: S.table
  }, /*#__PURE__*/_react.default.createElement("thead", null, /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "#"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Title"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Owner Name"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Thumbnail"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Categories"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Services"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Workers"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Status"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Change Approve Status"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Change Active Status"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Delete"))), /*#__PURE__*/_react.default.createElement("tbody", null, stores && stores.length > 0 ? stores.map((store, index) => /*#__PURE__*/_react.default.createElement("tr", {
    key: store.id,
    style: {
      background: index % 2 === 0 ? '#fff' : '#fafaf8'
    }
  }, /*#__PURE__*/_react.default.createElement("td", {
    style: S.tdNum
  }, index + 1), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      fontWeight: 500
    }
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreFrontPage(store?.slug),
    target: "_blank",
    rel: "noopener noreferrer",
    style: S.linkText
  }, store?.title)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.masterAdminUsers,
    state: {
      highlightId: store.user?.id
    },
    style: S.linkText
  }, store.user?.username)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, store.thumbnail ? /*#__PURE__*/_react.default.createElement("img", {
    style: S.thumbnail,
    src: `${process.env.REACT_APP_IMG_URL}/${store.thumbnail}`,
    alt: ""
  }) : '-'), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, store.services_categories?.length ?? 0), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, store.services?.length ?? 0), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, store.workers?.length ?? 0), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("span", {
    style: {
      ...S.statusText,
      color: store.status === 'active' && store.is_active_by_admin == 1 ? '#27500a' : '#791f1f'
    }
  }, store.status === 'active' ? store.is_active_by_admin == 1 ? 'active' : store.is_active_by_admin != 1 ? 'Disabled by admin' : "" : 'Waiting for approval')), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement(_ActiveDeactiveSwitch.default, {
    id: store.id,
    apiUrl: "/updateStatusApproveMaster",
    status: store.status,
    label: store.status == 'active' ? 'Approved' : 'Approve',
    onStatusChange: handleStatusChange
  })), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement(_ActiveDeactiveSwitchMaster.default, {
    id: store.id,
    apiUrl: "/updateStatusMaster",
    status: store.is_active_by_admin,
    model: 'Store',
    label: store.is_active_by_admin == '1' ? 'Active' : 'Disabled',
    onStatusChange: handleStatusChange
  })), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement(_DeleteButton.default, {
    id: store.id,
    url: "/deleteStore",
    onStatusChange: handleStatusChange
  })))) : /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("td", {
    colSpan: 12,
    style: {
      ...S.td,
      textAlign: 'center',
      color: '#aaa',
      padding: '32px'
    }
  }, "No Stores"))))), /*#__PURE__*/_react.default.createElement("div", {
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
var _default = exports.default = MasterStoresPage;