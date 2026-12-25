"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _axiosClient = _interopRequireDefault(require("../../../../axios-client"));
var _BackButton = _interopRequireDefault(require("../../../BackButton/BackButton"));
var _SnackBarContext = require("../../../../contexts/SnackBarContext");
var _Loader = _interopRequireDefault(require("../../../Loader/Loader"));
var _Layout = _interopRequireDefault(require("../../Layout/Layout"));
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
  title: {
    fontSize: "20px",
    fontWeight: 600,
    color: "#1a1a2e",
    margin: 0
  },
  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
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
  card: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    overflow: "hidden",
    overflowX: "auto"
  },
  form: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    padding: "20px",
    marginBottom: "20px"
  },
  formTitle: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#1a1a2e",
    marginTop: 0,
    marginBottom: "16px"
  },
  hint: {
    fontSize: "11px",
    color: "#aaa",
    marginTop: "4px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
    minWidth: "900px"
  },
  th: {
    padding: "12px 14px",
    textAlign: "left",
    color: "#888",
    fontWeight: 500,
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    borderBottom: "1px solid #f0efe8",
    whiteSpace: "nowrap"
  },
  td: {
    padding: "12px 14px",
    color: "#1a1a2e",
    fontSize: "13px",
    borderBottom: "0.5px solid #f5f4f0",
    verticalAlign: "middle"
  },
  tdNum: {
    padding: "12px 14px",
    color: "#aaa",
    fontSize: "12px",
    borderBottom: "0.5px solid #f5f4f0"
  },
  limitPill: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    background: "#f0efe8",
    color: "#555",
    marginRight: "4px"
  },
  unlimitedPill: {
    display: "inline-block",
    padding: "2px 8px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    background: "#eaf3de",
    color: "#27500a",
    marginRight: "4px"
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
const BILLING_INTERVALS = ["free", "month", "year"];
const emptyForm = {
  id: null,
  name: "",
  description: "",
  price: "",
  billing_interval: "month",
  stripe_price_id: "",
  max_stores: "",
  max_portfolio_images: "",
  max_services: "",
  max_bundles: "",
  features: "",
  is_active: true,
  is_popular: false
};
function MasterMembershipPlansPage() {
  const [loading, setLoading] = (0, _react.useState)(true);
  const [plans, setPlans] = (0, _react.useState)([]);
  const [showForm, setShowForm] = (0, _react.useState)(false);
  const [form, setForm] = (0, _react.useState)(emptyForm);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  (0, _react.useEffect)(() => {
    fetchPlans();
  }, []);
  const fetchPlans = async () => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get("/getMembershipPlansAdmin");
      setPlans(data.membershipPlans);
    } catch (error) {
      console.error("Failed to fetch membership plans:", error);
      showSnackbar("Failed to fetch membership plans", "error");
    } finally {
      setLoading(false);
    }
  };
  const handleEditClick = plan => {
    setForm({
      id: plan.id,
      name: plan.name,
      description: plan.description || "",
      price: plan.price,
      billing_interval: plan.billing_interval,
      stripe_price_id: plan.stripe_price_id || "",
      max_stores: plan.max_stores ?? "",
      max_portfolio_images: plan.max_portfolio_images ?? "",
      max_services: plan.max_services ?? "",
      max_bundles: plan.max_bundles ?? "",
      features: Array.isArray(plan.features) ? plan.features.join(", ") : "",
      is_active: !!plan.is_active,
      is_popular: !!plan.is_popular
    });
    setShowForm(true);
  };
  const handleCancel = () => {
    setForm(emptyForm);
    setShowForm(false);
  };
  const handleChange = field => e => {
    setForm(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: form.price,
        billing_interval: form.billing_interval,
        stripe_price_id: form.stripe_price_id || null,
        max_stores: form.max_stores === "" ? null : Number(form.max_stores),
        max_portfolio_images: form.max_portfolio_images === "" ? null : Number(form.max_portfolio_images),
        max_services: form.max_services === "" ? null : Number(form.max_services),
        max_bundles: form.max_bundles === "" ? null : Number(form.max_bundles),
        features: form.features ? form.features.split(",").map(f => f.trim()).filter(Boolean) : [],
        is_active: form.is_active,
        is_popular: form.is_popular
      };
      const {
        data
      } = await _axiosClient.default.put(`/updateMembershipPlan/${form.id}`, payload);
      setPlans(data.membershipPlans);
      showSnackbar(data.message || "Membership plan updated", "success");
    } catch (error) {
      console.error("Failed to update membership plan:", error);
      showSnackbar("Failed to update membership plan", "error");
    } finally {
      setLoading(false);
      setShowForm(false);
      setForm(emptyForm);
    }
  };
  const renderLimit = value => value === null || value === undefined ? /*#__PURE__*/_react.default.createElement("span", {
    style: S.unlimitedPill
  }, "Unlimited") : /*#__PURE__*/_react.default.createElement("span", {
    style: S.limitPill
  }, value);
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("h5", {
    style: S.title
  }, "Membership Plans"), /*#__PURE__*/_react.default.createElement("div", {
    style: S.headerActions
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null))), showForm && /*#__PURE__*/_react.default.createElement("div", {
    style: S.form
  }, /*#__PURE__*/_react.default.createElement("h6", {
    style: S.formTitle
  }, "Edit ", form.name, " Plan"), /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
      marginBottom: "12px"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Plan Name",
    value: form.name,
    onChange: handleChange("name"),
    required: true,
    size: "small"
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Description",
    value: form.description,
    onChange: handleChange("description"),
    size: "small"
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Price",
    type: "number",
    value: form.price,
    onChange: handleChange("price"),
    required: true,
    size: "small",
    inputProps: {
      step: "1",
      min: 0
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    select: true,
    fullWidth: true,
    label: "Billing Interval",
    value: form.billing_interval,
    onChange: handleChange("billing_interval"),
    required: true,
    size: "small"
  }, BILLING_INTERVALS.map(o => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: o,
    value: o
  }, o.charAt(0).toUpperCase() + o.slice(1)))), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Stripe Price ID",
    value: form.stripe_price_id,
    onChange: handleChange("stripe_price_id"),
    size: "small",
    placeholder: "price_xxxxx"
  }), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Max Stores",
    type: "number",
    value: form.max_stores,
    onChange: handleChange("max_stores"),
    size: "small",
    inputProps: {
      min: 0
    }
  }), /*#__PURE__*/_react.default.createElement("div", {
    style: S.hint
  }, "Leave blank for unlimited")), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Max Portfolio Images",
    type: "number",
    value: form.max_portfolio_images,
    onChange: handleChange("max_portfolio_images"),
    size: "small",
    inputProps: {
      min: 0
    }
  }), /*#__PURE__*/_react.default.createElement("div", {
    style: S.hint
  }, "Leave blank for unlimited")), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Max Services",
    type: "number",
    value: form.max_services,
    onChange: handleChange("max_services"),
    size: "small",
    inputProps: {
      min: 0
    }
  }), /*#__PURE__*/_react.default.createElement("div", {
    style: S.hint
  }, "Leave blank for unlimited")), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Max Bundles",
    type: "number",
    value: form.max_bundles,
    onChange: handleChange("max_bundles"),
    size: "small",
    inputProps: {
      min: 0
    }
  }), /*#__PURE__*/_react.default.createElement("div", {
    style: S.hint
  }, "Leave blank for unlimited")), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Features (comma separated)",
    value: form.features,
    onChange: handleChange("features"),
    size: "small",
    placeholder: "1 store, 5 portfolio images, 4 services"
  }), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("label", {
    style: {
      fontSize: "13px",
      color: "#555",
      display: "flex",
      alignItems: "center",
      gap: "8px"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Switch, {
    checked: form.is_active,
    onChange: e => setForm(prev => ({
      ...prev,
      is_active: e.target.checked
    })),
    size: "small"
  }), "Plan Active")), /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("label", {
    style: {
      fontSize: "13px",
      color: "#555",
      display: "flex",
      alignItems: "center",
      gap: "8px"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Switch, {
    checked: form.is_popular,
    onChange: e => setForm(prev => ({
      ...prev,
      is_popular: e.target.checked
    })),
    size: "small"
  }), "Mark as Most Popular")))), /*#__PURE__*/_react.default.createElement("div", {
    style: {
      display: "flex",
      gap: "10px"
    }
  }, /*#__PURE__*/_react.default.createElement("button", {
    type: "submit",
    style: S.saveBtn
  }, "Save Plan"), /*#__PURE__*/_react.default.createElement("button", {
    type: "button",
    style: S.cancelBtn,
    onClick: handleCancel
  }, "Cancel")))), /*#__PURE__*/_react.default.createElement("div", {
    style: S.card
  }, /*#__PURE__*/_react.default.createElement("table", {
    style: S.table
  }, /*#__PURE__*/_react.default.createElement("thead", null, /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "#"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Name"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Price"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Interval"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Stores"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Portfolio Images"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Services"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Bundles"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Status"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Edit"))), /*#__PURE__*/_react.default.createElement("tbody", null, plans && plans.length > 0 ? plans.map((plan, i) => /*#__PURE__*/_react.default.createElement("tr", {
    key: plan.id,
    style: {
      background: i % 2 === 0 ? "#fff" : "#fafaf8"
    }
  }, /*#__PURE__*/_react.default.createElement("td", {
    style: S.tdNum
  }, i + 1), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      fontWeight: 500
    }
  }, plan.name), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, Number(plan.price) === 0 ? "Free" : `PKR ${parseInt(plan.price).toFixed(0)}`), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      textTransform: "capitalize"
    }
  }, plan.billing_interval), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, renderLimit(plan.max_stores)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, renderLimit(plan.max_portfolio_images)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, renderLimit(plan.max_services)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, renderLimit(plan.max_bundles)), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("span", {
    style: plan.is_active ? S.badgeActive : S.badgeDisabled
  }, plan.is_active ? "Active" : "Disabled")), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: S.editBtn,
    onClick: () => handleEditClick(plan)
  }, "Edit")))) : /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("td", {
    colSpan: 10,
    style: {
      ...S.td,
      textAlign: "center",
      color: "#aaa",
      padding: "32px"
    }
  }, "No membership plans found")))))));
}
var _default = exports.default = MasterMembershipPlansPage;