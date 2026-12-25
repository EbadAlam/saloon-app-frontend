"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _reactRouterDom = require("react-router-dom");
var _Layout = _interopRequireDefault(require("../Layout/Layout"));
var _Loader = _interopRequireDefault(require("../../Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _ActiveDeactiveSwitch = _interopRequireDefault(require("../../ActiveDeactiveSwitch/ActiveDeactiveSwitch"));
var _DeleteButton = _interopRequireDefault(require("../../DeleteButton/DeleteButton"));
var _SnackBarContext = require("../../../contexts/SnackBarContext");
var _ArrowBack = _interopRequireDefault(require("@mui/icons-material/ArrowBack"));
var _routes = require("../../../routes");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const S = {
  page: {
    padding: "24px",
    background: "#f5f4f0",
    minHeight: "100vh"
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px"
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  backBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 14px",
    border: "1px solid #1a1a2e",
    borderRadius: "8px",
    background: "#fff",
    color: "#1a1a2e",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500
  },
  sep: {
    color: "#bbb",
    fontSize: "13px"
  },
  crumb: {
    fontSize: "14px",
    color: "#888",
    textDecoration: "none"
  },
  crumbActive: {
    fontSize: "14px",
    color: "#1a1a2e",
    fontWeight: 500
  },
  addBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 18px",
    borderRadius: "8px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500
  },
  cancelBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 18px",
    borderRadius: "8px",
    background: "#fff",
    color: "#1a1a2e",
    border: "1px solid #1a1a2e",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500
  },
  planBanner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "12px 16px",
    marginBottom: "16px",
    borderRadius: "10px",
    background: "#fdf3e2",
    border: "1px solid #f0dba8"
  },
  planBannerText: {
    fontSize: "13px",
    color: "#6b4e12",
    margin: 0
  },
  planBannerLink: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#fff",
    background: "#c08a3e",
    padding: "6px 14px",
    borderRadius: "999px",
    textDecoration: "none",
    whiteSpace: "nowrap"
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    overflow: "hidden"
  },
  form: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    padding: "20px",
    marginBottom: "20px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px"
  },
  th: {
    padding: "12px 14px",
    textAlign: "left",
    color: "#888",
    fontWeight: 500,
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    borderBottom: "1px solid #f0efe8"
  },
  td: {
    padding: "12px 14px",
    color: "#1a1a2e",
    fontSize: "13px",
    borderBottom: "0.5px solid #f5f4f0"
  },
  tdMuted: {
    padding: "12px 14px",
    color: "#aaa",
    fontSize: "13px",
    borderBottom: "0.5px solid #f5f4f0"
  },
  tdNum: {
    padding: "12px 14px",
    color: "#aaa",
    fontSize: "12px",
    borderBottom: "0.5px solid #f5f4f0"
  },
  rowPlanDisabled: {
    opacity: 0.6
  },
  badgeActive: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    background: "#eaf3de",
    color: "#27500a"
  },
  badgeDisabled: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    background: "#fcebeb",
    color: "#791f1f"
  },
  badgePlanLimit: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    background: "#f6ebd9",
    color: "#8a6116"
  },
  planLimitNote: {
    fontSize: "11px",
    color: "#c08a3e",
    fontWeight: 500
  },
  editBtn: {
    padding: "5px 14px",
    borderRadius: "7px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: 500
  },
  saveBtn: {
    marginTop: "16px",
    padding: "8px 20px",
    borderRadius: "8px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500
  }
};
function Servicespage() {
  const [loading, setLoading] = (0, _react.useState)(true);
  const [services, setServices] = (0, _react.useState)([]);
  const [storeName, setStoreName] = (0, _react.useState)("");
  const [categories, setCategories] = (0, _react.useState)([]);
  const [showForm, setShowForm] = (0, _react.useState)(false);
  const [title, setTitle] = (0, _react.useState)("");
  const [categoryId, setCategoryId] = (0, _react.useState)("");
  const [price, setPrice] = (0, _react.useState)("");
  const [eta, setEta] = (0, _react.useState)("");
  const [gender, setGender] = (0, _react.useState)("");
  const [currency, setCurrency] = (0, _react.useState)("PKR");
  const [serviceId, setServiceId] = (0, _react.useState)("");
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const {
    storeId
  } = (0, _reactRouterDom.useParams)();
  const genderOptions = ["male", "female"];
  const etaOptions = ["30 minutes", "45 minutes", "1 hour", "1 hour 15 minutes", "1 hour 30 minutes", "1 hour 45 minutes", "2 hours"];
  (0, _react.useEffect)(() => {
    fetchServices();
    fetchStoreCategories();
  }, []);
  const fetchStoreCategories = async () => {
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getStoreCategories/${storeId}`);
      setCategories(data.categories);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };
  const fetchServices = async () => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getServices/${storeId}`);
      setServices(data.services);
      setStoreName(data.storeName);
    } catch (error) {
      console.error("Failed to fetch services:", error);
    } finally {
      setLoading(false);
    }
  };
  const resetForm = () => {
    setTitle("");
    setCategoryId("");
    setPrice("");
    setEta("");
    setGender("");
    setServiceId("");
    setCurrency("PKR");
  };
  const handleToggleForm = () => {
    resetForm();
    setShowForm(prev => !prev);
  };
  const handleFormSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.post(`/addServices`, {
        store_id: storeId,
        title,
        service_category_id: categoryId,
        price,
        eta,
        gender,
        currency,
        serviceId
      });
      setServices(data.services);
      showSnackbar(data.message || "Service saved", "success");
    } catch (error) {
      console.error("Failed to save service:", error);
      showSnackbar(error?.response?.data?.message || "Failed to save service", "error");
    } finally {
      setLoading(false);
      setShowForm(false);
      resetForm();
    }
  };
  const handleStatusChange = newStatus => {
    showSnackbar(newStatus.message, newStatus.success ? "success" : "error");
    fetchServices();
  };
  const handleToggleEditForm = service => {
    setTitle(service.title);
    setCategoryId(service.category.id);
    setPrice(service.price);
    setEta(service.eta);
    setGender(service.gender);
    setServiceId(service.id);
    setShowForm(true);
  };

  // A service is disabled by the membership plan when the backend has
  // flipped is_active_by_membership to false during reconciliation —
  // separate from the vendor's own on/off switch and from admin disable.
  const isPlanDisabled = s => s.is_active_by_membership == 0;
  const isAdminDisabled = s => s.is_active_by_admin != 1;
  const isActive = s => s.status === "active" && s.is_active_by_admin == 1 && !isPlanDisabled(s);
  const planDisabledCount = services.filter(s => isPlanDisabled(s) && !isAdminDisabled(s)).length;
  const renderStatusBadge = s => {
    if (isAdminDisabled(s)) {
      return /*#__PURE__*/_react.default.createElement("span", {
        style: S.badgeDisabled
      }, "Disabled by admin");
    }
    if (isPlanDisabled(s)) {
      return /*#__PURE__*/_react.default.createElement("span", {
        style: S.badgePlanLimit
      }, "Inactive");
    }
    return /*#__PURE__*/_react.default.createElement("span", {
      style: isActive(s) ? S.badgeActive : S.badgeDisabled
    }, isActive(s) ? "Active" : "Inactive");
  };
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.nav
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: S.backBtn,
    onClick: () => window.history.back()
  }, /*#__PURE__*/_react.default.createElement(_ArrowBack.default, {
    style: {
      fontSize: 14
    }
  }), " Back"), /*#__PURE__*/_react.default.createElement("span", {
    style: S.sep
  }, "\u203A"), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.adminStores,
    style: S.crumb
  }, "Stores"), /*#__PURE__*/_react.default.createElement("span", {
    style: S.sep
  }, "\u203A"), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.getAdminSingleStore(storeId),
    style: S.crumb
  }, storeName || "..."), /*#__PURE__*/_react.default.createElement("span", {
    style: S.sep
  }, "\u203A"), /*#__PURE__*/_react.default.createElement("span", {
    style: S.crumbActive
  }, "Services")), /*#__PURE__*/_react.default.createElement("button", {
    style: showForm ? S.cancelBtn : S.addBtn,
    onClick: handleToggleForm
  }, showForm ? "Cancel" : "+ Add Service")), planDisabledCount > 0 && /*#__PURE__*/_react.default.createElement("div", {
    style: S.planBanner
  }, /*#__PURE__*/_react.default.createElement("p", {
    style: S.planBannerText
  }, planDisabledCount, " service", planDisabledCount === 1 ? "" : "s", " ", planDisabledCount === 1 ? "is" : "are", " currently inactive due to your plan's limit. Turn one on below \u2014 if you're at capacity, turn off another active service first, or upgrade for more room."), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.vendorMembership,
    style: S.planBannerLink
  }, "Upgrade Plan")), showForm && /*#__PURE__*/_react.default.createElement("div", {
    style: S.form
  }, /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleFormSubmit
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
      marginBottom: "12px"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Service Title",
    value: title,
    onChange: e => setTitle(e.target.value),
    required: true,
    size: "small"
  }), /*#__PURE__*/_react.default.createElement(_material.FormControl, {
    fullWidth: true,
    size: "small"
  }, /*#__PURE__*/_react.default.createElement(_material.InputLabel, {
    id: "cat-label"
  }, "Service Category"), /*#__PURE__*/_react.default.createElement(_material.Select, {
    labelId: "cat-label",
    value: categoryId,
    label: "Service Category",
    onChange: e => setCategoryId(e.target.value),
    required: true
  }, categories?.filter(c => c.category.status === "active").map(c => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: c.id,
    value: c.category.id
  }, c.category.title)))), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Price",
    type: "number",
    value: price,
    onChange: e => setPrice(e.target.value),
    required: true,
    size: "small",
    InputProps: {
      startAdornment: /*#__PURE__*/_react.default.createElement(_material.InputAdornment, {
        position: "start"
      }, currency)
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    select: true,
    fullWidth: true,
    label: "Estimated Time",
    value: eta,
    onChange: e => setEta(e.target.value),
    required: true,
    size: "small"
  }, etaOptions.map(o => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: o,
    value: o
  }, o))), /*#__PURE__*/_react.default.createElement(_material.FormControl, {
    fullWidth: true,
    size: "small"
  }, /*#__PURE__*/_react.default.createElement(_material.InputLabel, {
    id: "gender-label"
  }, "Gender (Optional)"), /*#__PURE__*/_react.default.createElement(_material.Select, {
    labelId: "gender-label",
    value: gender,
    label: "Gender",
    onChange: e => setGender(e.target.value)
  }, genderOptions.map(o => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: o,
    value: o
  }, o.charAt(0).toUpperCase() + o.slice(1)))))), /*#__PURE__*/_react.default.createElement("button", {
    type: "submit",
    style: S.saveBtn
  }, serviceId ? "Update Service" : "Save Service"))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.card
  }, /*#__PURE__*/_react.default.createElement("table", {
    style: S.table
  }, /*#__PURE__*/_react.default.createElement("thead", null, /*#__PURE__*/_react.default.createElement("tr", null, ["#", "Title", "Category", "ETA", "Price", "Gender", "Status", "Toggle", "Edit", ""].map(h => /*#__PURE__*/_react.default.createElement("th", {
    key: h,
    style: S.th
  }, h)))), /*#__PURE__*/_react.default.createElement("tbody", null, services && services.length > 0 ? services.map((s, i) => /*#__PURE__*/_react.default.createElement("tr", {
    key: s.id,
    style: {
      background: i % 2 === 0 ? "#fff" : "#fafaf8",
      ...(isPlanDisabled(s) ? S.rowPlanDisabled : {})
    }
  }, /*#__PURE__*/_react.default.createElement("td", {
    style: S.tdNum
  }, i + 1), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      fontWeight: 500
    }
  }, s.title), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, s.category.title), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, s.eta), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, s.currency, " ", s.price), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      color: s.gender ? "#1a1a2e" : "#aaa"
    }
  }, s.gender ? s.gender.charAt(0).toUpperCase() + s.gender.slice(1) : "—"), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, renderStatusBadge(s)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, isAdminDisabled(s) ? null : /*#__PURE__*/_react.default.createElement(_ActiveDeactiveSwitch.default, {
    id: s.id,
    apiUrl: "/updateServicesStatus",
    status: s.status === "active" && !isPlanDisabled(s) ? "active" : "inactive",
    onStatusChange: handleStatusChange
  })), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: S.editBtn,
    onClick: () => handleToggleEditForm(s)
  }, "Edit")), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement(_DeleteButton.default, {
    id: s.id,
    url: "/deleteServices",
    onStatusChange: handleStatusChange
  })))) : /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("td", {
    colSpan: 10,
    style: {
      ...S.td,
      textAlign: "center",
      color: "#aaa",
      padding: "32px"
    }
  }, "No services found")))))));
}
var _default = exports.default = Servicespage;