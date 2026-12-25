"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = SingleStore;
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _material = require("@mui/material");
var _ArrowBack = _interopRequireDefault(require("@mui/icons-material/ArrowBack"));
var _Circle = _interopRequireDefault(require("@mui/icons-material/Circle"));
var _ErrorOutline = _interopRequireDefault(require("@mui/icons-material/ErrorOutline"));
var _AccessTime = _interopRequireDefault(require("@mui/icons-material/AccessTime"));
var _OpenInNew = _interopRequireDefault(require("@mui/icons-material/OpenInNew"));
var _Edit = _interopRequireDefault(require("@mui/icons-material/Edit"));
var _Layout = _interopRequireDefault(require("../Layout/Layout"));
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _routes = require("../../../routes");
var _reactHelmetAsync = require("react-helmet-async");
var _SnackBarContext = require("../../../contexts/SnackBarContext");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const statusConfig = storeData => {
  if (storeData.is_active_by_admin != 1) return {
    label: "Disabled by admin",
    icon: /*#__PURE__*/_react.default.createElement(_ErrorOutline.default, {
      sx: {
        fontSize: 12
      }
    }),
    sx: {
      background: "#FCEBEB",
      color: "#A32D2D"
    }
  };
  if (storeData.status !== "active") return {
    label: "Pending approval",
    icon: /*#__PURE__*/_react.default.createElement(_AccessTime.default, {
      sx: {
        fontSize: 12
      }
    }),
    sx: {
      background: "#FAEEDA",
      color: "#854F0B"
    }
  };
  return {
    label: "Active",
    icon: /*#__PURE__*/_react.default.createElement(_Circle.default, {
      sx: {
        fontSize: 9
      }
    }),
    sx: {
      background: "#EAF3DE",
      color: "#3B6D11"
    }
  };
};
const pill = {
  display: "inline-flex",
  alignItems: "center",
  gap: "5px",
  fontSize: 11,
  fontWeight: 500,
  padding: "4px 10px",
  borderRadius: 20,
  whiteSpace: "nowrap"
};
const actionBtn = {
  fontSize: 12,
  textTransform: "none",
  border: "0.5px solid #ddd",
  borderRadius: "8px",
  color: "#333",
  background: "#fff",
  "&:hover": {
    background: "#f5f5f5"
  },
  px: 1.5,
  py: 0.75
};
const sectionLabel = {
  fontSize: 11,
  letterSpacing: "0.06em",
  color: "#aaa",
  textTransform: "uppercase",
  mb: 1
};
function SingleStore() {
  const {
    storeId
  } = (0, _reactRouterDom.useParams)();
  const navigate = (0, _reactRouterDom.useNavigate)();
  const location = (0, _reactRouterDom.useLocation)();
  const [storeData, setStoreData] = (0, _react.useState)(null);
  const [loading, setLoading] = (0, _react.useState)(true);
  const [success, setSuccess] = (0, _react.useState)("");
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  (0, _react.useEffect)(() => {
    _axiosClient.default.get(`/getStoreDetails/${storeId}`).then(({
      data
    }) => {
      setStoreData(data.storeDetails);
      setLoading(false);
    }).catch(err => console.error("Error fetching store details:", err));
  }, [storeId]);
  (0, _react.useEffect)(() => {
    if (location.state?.success) {
      setSuccess(location.state.success);
      window.history.replaceState({}, document.title);
      const timer = setTimeout(() => {
        setSuccess("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [location]);
  (0, _react.useEffect)(() => {
    if (success) {
      showSnackbar(success, "success");
    }
  }, [success]);
  const unseenBookings = storeData?.bookings?.filter(b => b.is_seen === "false").length ?? 0;
  const hasCategories = (storeData?.services_categories?.length ?? 0) > 0;
  const hasServices = (storeData?.services?.length ?? 0) > 0;
  const hasHours = (storeData?.working_hours?.length ?? 0) > 0;
  const status = storeData ? statusConfig(storeData) : null;
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, /*#__PURE__*/_react.default.createElement(_reactHelmetAsync.Helmet, null, /*#__PURE__*/_react.default.createElement("title", null, "Vendor Stores Page - ", process.env.REACT_APP_NAME), /*#__PURE__*/_react.default.createElement("meta", {
    name: "description",
    content: "Vendor stores page for managing and viewing store details"
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "container-fluid dashboard-content"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    mb: 3.5
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    onClick: () => navigate(-1),
    startIcon: /*#__PURE__*/_react.default.createElement(_ArrowBack.default, {
      sx: {
        fontSize: 14
      }
    }),
    sx: {
      ...actionBtn,
      fontSize: 13
    }
  }, "Back"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    fontSize: 13,
    color: "#aaa"
  }, "Stores \u203A", " ", /*#__PURE__*/_react.default.createElement("span", {
    style: {
      color: "#555"
    }
  }, storeData?.title ?? "..."))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      border: "0.5px solid #e0e0e0",
      borderRadius: 4,
      overflow: "hidden",
      background: "#fff",
      maxWidth: "50%"
    }
  }, loading ? /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "rectangular",
    width: "100%",
    height: 240
  }) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    position: "relative"
  }, storeData.thumbnail ? /*#__PURE__*/_react.default.createElement("img", {
    src: `${process.env.REACT_APP_IMG_URL}${storeData.thumbnail}`,
    alt: storeData.title,
    style: {
      width: "100%",
      height: 240,
      objectFit: "cover",
      display: "block"
    }
  }) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      width: "100%",
      height: 240,
      background: "#f5f5f5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#bbb",
      fontSize: 13
    }
  }, "No thumbnail"), storeData.is_active_by_admin != 1 && /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      position: "absolute",
      inset: 0,
      background: "rgba(0,0,0,0.55)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontSize: 14,
      fontWeight: 500
    }
  }, "This store is disabled by admin")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    p: {
      xs: 2.5,
      md: 3.5
    }
  }, loading ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    mb: 2
  }, /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    width: "50%",
    height: 30
  }), /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    width: "25%",
    height: 20
  })) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 1.5,
    mb: 1
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    fontSize: 21,
    fontWeight: 500,
    color: "#111"
  }, storeData.title), /*#__PURE__*/_react.default.createElement(_material.Box, {
    component: "span",
    sx: {
      ...pill,
      ...status.sx
    }
  }, status.icon, " ", status.label)), !loading && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, storeData.address && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    fontSize: 13,
    color: "#888",
    mb: 0.75
  }, storeData.address), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    fontSize: 13,
    color: "#666",
    lineHeight: 1.7,
    mb: 2.5
  }, storeData.about ?? "No details about this store.")), !loading && /*#__PURE__*/_react.default.createElement(_material.Stack, {
    gap: 1,
    mb: 2.5
  }, !hasCategories && /*#__PURE__*/_react.default.createElement(_material.Alert, {
    severity: "error",
    sx: {
      fontSize: 12,
      py: 0.5
    }
  }, "No service categories yet.", " ", /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddCategory(storeData.id)
  }, "Add now")), !hasServices && /*#__PURE__*/_react.default.createElement(_material.Alert, {
    severity: "error",
    sx: {
      fontSize: 12,
      py: 0.5
    }
  }, !hasCategories ? /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, "No services yet.", " ", /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddCategory(storeData.id)
  }, "Add categories first")) : /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddServices(storeData.id),
    state: {
      servicesCategories: storeData.services_categories
    }
  }, "Add services"), " ", "\u2014 your store has none yet.")), !hasHours && /*#__PURE__*/_react.default.createElement(_material.Alert, {
    severity: "error",
    sx: {
      fontSize: 12,
      py: 0.5
    }
  }, "No working hours set.", " ", /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddWorkingHours(storeData.id)
  }, "Add now"))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      height: "0.5px",
      background: "#efefef",
      mb: 2.5
    }
  }), loading ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 1.5,
    mb: 2.5
  }, /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "rectangular",
    height: 72,
    sx: {
      borderRadius: 2
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Skeleton, {
    variant: "rectangular",
    height: 72,
    sx: {
      borderRadius: 2
    }
  })) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 1.5,
    mb: 2.5
  }, [{
    label: "Store leads",
    val: storeData.store_leads_count ?? 0,
    sub: "total submissions"
  }, {
    label: "WhatsApp leads",
    val: storeData.whatsapp_leads_count ?? 0,
    sub: "click-throughs"
  }].map(s => /*#__PURE__*/_react.default.createElement(_material.Box, {
    key: s.label,
    sx: {
      background: "#f8f8f8",
      borderRadius: 2,
      p: "12px 14px"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    fontSize: 11,
    color: "#999",
    mb: 0.5
  }, s.label), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    fontSize: 19,
    fontWeight: 500,
    color: "#111"
  }, s.val), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    fontSize: 11,
    color: "#bbb",
    mt: 0.25
  }, s.sub)))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      height: "0.5px",
      background: "#efefef",
      mb: 2.5
    }
  }), !loading && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    sx: sectionLabel
  }, "Quick actions"), /*#__PURE__*/_react.default.createElement(_material.Stack, {
    direction: "row",
    flexWrap: "wrap",
    gap: 1,
    mb: 3
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getStoreFrontPage(storeData.slug),
    target: "_blank",
    rel: "noopener noreferrer"
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: {
      ...actionBtn,
      background: "#1a1a1a",
      color: "#fff",
      borderColor: "#1a1a1a",
      "&:hover": {
        background: "#333"
      }
    },
    endIcon: /*#__PURE__*/_react.default.createElement(_OpenInNew.default, {
      sx: {
        fontSize: 13
      }
    })
  }, "View store")), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminEditStore(storeData.id)
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn,
    startIcon: /*#__PURE__*/_react.default.createElement(_Edit.default, {
      sx: {
        fontSize: 13
      }
    })
  }, "Edit store"))), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    sx: sectionLabel
  }, "Manage"), /*#__PURE__*/_react.default.createElement(_material.Stack, {
    direction: "row",
    flexWrap: "wrap",
    gap: 1
  }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddCategory(storeData.id)
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn
  }, "Service categories (", storeData.services_categories?.length ?? 0, ")")), hasCategories && /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddServices(storeData.id),
    state: {
      servicesCategories: storeData.services_categories
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn
  }, "Services (", storeData.services?.length ?? 0, ")")), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminBundles(storeData.id),
    state: {
      servicesCategories: storeData.bundles ?? []
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn
  }, "Bundles (", storeData.bundles?.length ?? 0, ")")), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddWorkingHours(storeData.id)
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn
  }, "Working hours (", storeData.working_hours?.length ?? 0, ")")), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminAddTeamMembers(storeData.id)
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn
  }, "Team members (", storeData.workers?.length ?? 0, ")")), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminBookings(storeData.id)
  }, /*#__PURE__*/_react.default.createElement(_material.Badge, {
    badgeContent: unseenBookings,
    color: "primary"
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn
  }, "Bookings (", storeData.bookings?.length ?? 0, ")"))), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminReviews(storeData.id)
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn
  }, "Reviews (", storeData.reviews?.length ?? 0, ")")), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminPortfolio(storeData.id)
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    sx: actionBtn
  }, "Portfolio"))))))));
}