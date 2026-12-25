"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = NotificationBell;
var _react = require("react");
var _reactRouterDom = require("react-router-dom");
var _material = require("@mui/material");
var _NotificationsNoneRounded = _interopRequireDefault(require("@mui/icons-material/NotificationsNoneRounded"));
var _EventAvailableRounded = _interopRequireDefault(require("@mui/icons-material/EventAvailableRounded"));
var _EventBusyRounded = _interopRequireDefault(require("@mui/icons-material/EventBusyRounded"));
var _StarRounded = _interopRequireDefault(require("@mui/icons-material/StarRounded"));
var _CategoryRounded = _interopRequireDefault(require("@mui/icons-material/CategoryRounded"));
var _WorkspacePremiumRounded = _interopRequireDefault(require("@mui/icons-material/WorkspacePremiumRounded"));
var _StorefrontRounded = _interopRequireDefault(require("@mui/icons-material/StorefrontRounded"));
var _PersonAddAlt1Rounded = _interopRequireDefault(require("@mui/icons-material/PersonAddAlt1Rounded"));
var _MailOutlineRounded = _interopRequireDefault(require("@mui/icons-material/MailOutlineRounded"));
var _notistack = require("notistack");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
require("./NotificationBell.scss");
var _routes = require("../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const POLL_MS = 30000;
const typeMeta = (type = "") => {
  if (type === "booking.cancelled") return {
    Icon: _EventBusyRounded.default,
    tone: "danger"
  };
  if (type.startsWith("booking.")) return {
    Icon: _EventAvailableRounded.default,
    tone: "rose"
  };
  if (type.startsWith("review.")) return {
    Icon: _StarRounded.default,
    tone: "gold"
  };
  if (type.startsWith("category.")) return {
    Icon: _CategoryRounded.default,
    tone: "sage"
  };
  if (type.startsWith("membership.")) return {
    Icon: _WorkspacePremiumRounded.default,
    tone: "plum"
  };
  if (type.startsWith("store.")) return {
    Icon: _StorefrontRounded.default,
    tone: "sage"
  };
  if (type.startsWith("vendor.")) return {
    Icon: _PersonAddAlt1Rounded.default,
    tone: "plum"
  };
  if (type.startsWith("inquiry.")) return {
    Icon: _MailOutlineRounded.default,
    tone: "gold"
  };
  return {
    Icon: _NotificationsNoneRounded.default,
    tone: "rose"
  };
};
const routeFor = (n, variant) => {
  if (variant === "admin") return adminRouteFor(n);
  const type = n.data?.type || "";
  const storeId = n.data?.data?.store_id;
  if (type.startsWith("booking.")) {
    return storeId ? _routes.ROUTES.getAdminBookings(storeId) : _routes.ROUTES.adminStores;
  }
  if (type.startsWith("review.")) {
    return storeId ? _routes.ROUTES.getAdminReviews(storeId) : _routes.ROUTES.adminStores;
  }
  if (type.startsWith("category.")) return null;
  if (type.startsWith("membership.")) return _routes.ROUTES.pricing;
  return null;
};
const adminRouteFor = n => {
  const type = n.data?.type || "";
  if (type.startsWith("store.")) return _routes.ROUTES.masterAdminStores;
  if (type.startsWith("review.")) return _routes.ROUTES.masterAdminReviews;
  if (type.startsWith("membership.")) return _routes.ROUTES.masterAdminVendorsSubscriptions;
  if (type.startsWith("vendor.")) return _routes.ROUTES.masterAdminUsers;
  if (type.startsWith("inquiry.")) return _routes.ROUTES.masterAdminInqueries;
  return null;
};
const timeAgo = iso => {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return new Date(iso).toLocaleDateString();
};
function NotificationBell({
  variant = "vendor"
}) {
  const navigate = (0, _reactRouterDom.useNavigate)();
  const {
    enqueueSnackbar
  } = (0, _notistack.useSnackbar)();
  const [anchorEl, setAnchorEl] = (0, _react.useState)(null);
  const [count, setCount] = (0, _react.useState)(0);
  const [items, setItems] = (0, _react.useState)([]);
  const [page, setPage] = (0, _react.useState)(1);
  const [lastPage, setLastPage] = (0, _react.useState)(1);
  const [loading, setLoading] = (0, _react.useState)(false);
  const prevCount = (0, _react.useRef)(0);
  const fetchCount = (0, _react.useCallback)(async () => {
    try {
      const {
        data
      } = await _axiosClient.default.get("/notifications/unread-count");
      setCount(data.count);
    } catch {
      /* silent: polling should never spam errors */
    }
  }, []);
  const fetchPage = (0, _react.useCallback)(async (p = 1) => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/notifications?page=${p}`);
      setItems(prev => p === 1 ? data.data : [...prev, ...data.data]);
      setPage(data.current_page);
      setLastPage(data.last_page);
    } catch {
      enqueueSnackbar("Could not load notifications", {
        variant: "error"
      });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  // Poll unread count; pause while tab is hidden
  (0, _react.useEffect)(() => {
    fetchCount();
    const id = setInterval(() => {
      if (!document.hidden) fetchCount();
    }, POLL_MS);
    const onVisible = () => !document.hidden && fetchCount();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [fetchCount]);

  // If the count rises while the panel is open, refresh the list
  (0, _react.useEffect)(() => {
    if (anchorEl && count > prevCount.current) fetchPage(1);
    prevCount.current = count;
  }, [count, anchorEl, fetchPage]);
  const handleOpen = e => {
    setAnchorEl(e.currentTarget);
    fetchPage(1);
  };
  const handleClick = async n => {
    if (!n.read_at) {
      setItems(prev => prev.map(i => i.id === n.id ? {
        ...i,
        read_at: new Date().toISOString()
      } : i));
      setCount(c => Math.max(0, c - 1));
      _axiosClient.default.post(`/notifications/${n.id}/read`).catch(fetchCount);
    }
    const to = routeFor(n, variant);
    if (to) {
      setAnchorEl(null);
      navigate(to);
    }
  };
  const markAllRead = async () => {
    try {
      await _axiosClient.default.post("/notifications/read-all");
      setItems(prev => prev.map(i => ({
        ...i,
        read_at: i.read_at || new Date().toISOString()
      })));
      setCount(0);
    } catch {
      enqueueSnackbar("Could not mark all as read", {
        variant: "error"
      });
    }
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(_material.IconButton, {
    onClick: handleOpen,
    className: "bt-notif__bell",
    "aria-label": "Notifications"
  }, /*#__PURE__*/React.createElement(_material.Badge, {
    badgeContent: count,
    max: 99,
    classes: {
      badge: "bt-notif__badge"
    }
  }, /*#__PURE__*/React.createElement(_NotificationsNoneRounded.default, null))), /*#__PURE__*/React.createElement(_material.Popover, {
    open: Boolean(anchorEl),
    anchorEl: anchorEl,
    onClose: () => setAnchorEl(null),
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "right"
    },
    transformOrigin: {
      vertical: "top",
      horizontal: "right"
    },
    slotProps: {
      paper: {
        className: "bt-notif__paper"
      }
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "bt-notif__head"
  }, /*#__PURE__*/React.createElement("h4", null, "Notifications"), /*#__PURE__*/React.createElement("button", {
    className: "bt-notif__link",
    onClick: markAllRead,
    disabled: count === 0
  }, "Mark all as read")), /*#__PURE__*/React.createElement("div", {
    className: "bt-notif__list"
  }, loading && items.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "bt-notif__state"
  }, /*#__PURE__*/React.createElement(_material.CircularProgress, {
    size: 22
  })), !loading && items.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "bt-notif__state"
  }, "You're all caught up."), items.map(n => {
    const {
      Icon,
      tone
    } = typeMeta(n.data?.type);
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      className: `bt-notif__item ${n.read_at ? "" : "is-unread"}`,
      onClick: () => handleClick(n)
    }, /*#__PURE__*/React.createElement("span", {
      className: `bt-notif__icon bt-notif__icon--${tone}`
    }, /*#__PURE__*/React.createElement(Icon, {
      fontSize: "small"
    })), /*#__PURE__*/React.createElement("span", {
      className: "bt-notif__body"
    }, /*#__PURE__*/React.createElement("span", {
      className: "bt-notif__title"
    }, n.data?.title), /*#__PURE__*/React.createElement("span", {
      className: "bt-notif__msg"
    }, n.data?.message), /*#__PURE__*/React.createElement("span", {
      className: "bt-notif__time"
    }, timeAgo(n.created_at))), !n.read_at && /*#__PURE__*/React.createElement("span", {
      className: "bt-notif__dot"
    }));
  }), page < lastPage && /*#__PURE__*/React.createElement("button", {
    className: "bt-notif__more",
    onClick: () => fetchPage(page + 1),
    disabled: loading
  }, loading ? "Loading..." : "Load more"))));
}