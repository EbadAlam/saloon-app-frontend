"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _Close = _interopRequireDefault(require("@mui/icons-material/Close"));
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
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
    marginBottom: "20px"
  },
  statCard: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    padding: "16px 18px"
  },
  statLabel: {
    fontSize: "11px",
    fontWeight: 500,
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    margin: 0
  },
  statValue: {
    fontSize: "26px",
    fontWeight: 600,
    color: "#1a1a2e",
    margin: "6px 0 0"
  },
  filtersRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "16px",
    alignItems: "center"
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    overflow: "hidden",
    overflowX: "auto"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
    minWidth: "1000px"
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
  badgeActive: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    textTransform: "capitalize",
    background: "#eaf3de",
    color: "#27500a"
  },
  badgeWarn: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    textTransform: "capitalize",
    background: "#fdf1da",
    color: "#8a5a00"
  },
  badgeMuted: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    textTransform: "capitalize",
    background: "#f0efe8",
    color: "#555"
  },
  badgeDisabled: {
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: 500,
    textTransform: "capitalize",
    background: "#fcebeb",
    color: "#791f1f"
  },
  expiringText: {
    color: "#c0392b",
    fontWeight: 600
  },
  changePlanBtn: {
    padding: "5px 14px",
    borderRadius: "7px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: 500
  },
  paginationRow: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "8px",
    padding: "14px"
  },
  pageBtn: {
    padding: "6px 14px",
    borderRadius: "7px",
    border: "1px solid #e0dfd8",
    background: "#fff",
    color: "#1a1a2e",
    fontSize: "12px",
    cursor: "pointer"
  },
  pageBtnDisabled: {
    opacity: 0.4,
    cursor: "not-allowed"
  },
  // ---- Change plan modal ----
  modalPaper: {
    borderRadius: "14px",
    maxWidth: "440px",
    width: "100%"
  },
  modalHeaderRow: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: "20px 20px 0 20px"
  },
  modalTitle: {
    fontSize: "17px",
    fontWeight: 600,
    color: "#1a1a2e",
    margin: 0
  },
  modalSubtitle: {
    fontSize: "12px",
    color: "#888",
    margin: "4px 0 0"
  },
  planOption: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #e0dfd8",
    marginTop: "10px",
    cursor: "pointer"
  },
  planOptionActive: {
    borderColor: "#1a1a2e",
    background: "#f5f4f0"
  },
  planOptionInfo: {
    flex: 1
  },
  planOptionName: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#1a1a2e",
    margin: 0
  },
  planOptionPrice: {
    fontSize: "11px",
    color: "#888",
    margin: "2px 0 0"
  },
  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    padding: "16px 20px 20px"
  },
  modalCancelBtn: {
    padding: "8px 18px",
    borderRadius: "8px",
    background: "#fff",
    color: "#1a1a2e",
    border: "1px solid #e0dfd8",
    fontSize: "13px",
    cursor: "pointer"
  },
  modalConfirmBtn: {
    padding: "8px 20px",
    borderRadius: "8px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "13px",
    cursor: "pointer"
  },
  modalConfirmBtnDisabled: {
    background: "#ccc",
    cursor: "not-allowed"
  }
};
const STATUS_FILTERS = [{
  value: "",
  label: "All statuses"
}, {
  value: "active",
  label: "Active"
}, {
  value: "trialing",
  label: "Trialing"
}, {
  value: "past_due",
  label: "Past Due"
}, {
  value: "canceled",
  label: "Canceled"
}, {
  value: "free",
  label: "Free"
}];
function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function statusBadgeStyle(status) {
  if (status === "active" || status === "trialing") return S.badgeActive;
  if (status === "past_due") return S.badgeWarn;
  if (status === "canceled") return S.badgeDisabled;
  return S.badgeMuted; // free
}
function ChangePlanModal({
  open,
  onClose,
  vendor,
  onConfirm,
  confirming
}) {
  const [plans, setPlans] = (0, _react.useState)([]);
  const [loadingPlans, setLoadingPlans] = (0, _react.useState)(false);
  const [selectedPlanId, setSelectedPlanId] = (0, _react.useState)(null);
  (0, _react.useEffect)(() => {
    if (!open) return;
    const fetchPlans = async () => {
      setLoadingPlans(true);
      try {
        const {
          data
        } = await _axiosClient.default.get("/getMembershipPlans");
        setPlans(data.membershipPlans || []);
      } catch (err) {
        console.error("Failed to fetch membership plans:", err);
      } finally {
        setLoadingPlans(false);
      }
    };
    fetchPlans();
    setSelectedPlanId(null);
  }, [open]);
  return /*#__PURE__*/_react.default.createElement(_material.Dialog, {
    open: open,
    onClose: onClose,
    PaperProps: {
      style: S.modalPaper
    }
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.modalHeaderRow
  }, /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("h3", {
    style: S.modalTitle
  }, "Change plan"), /*#__PURE__*/_react.default.createElement("p", {
    style: S.modalSubtitle
  }, vendor ? `Manually set the plan for ${vendor.username}.` : "")), /*#__PURE__*/_react.default.createElement(_material.IconButton, {
    onClick: onClose,
    size: "small"
  }, /*#__PURE__*/_react.default.createElement(_Close.default, {
    fontSize: "small"
  }))), /*#__PURE__*/_react.default.createElement(_material.DialogContent, null, loadingPlans ? /*#__PURE__*/_react.default.createElement("p", {
    style: {
      fontSize: "13px",
      color: "#888"
    }
  }, "Loading plans\u2026") : plans.map(p => {
    const isCurrent = p.id === vendor?.plan?.id;
    const isSelected = p.id === selectedPlanId;
    return /*#__PURE__*/_react.default.createElement("div", {
      key: p.id,
      style: {
        ...S.planOption,
        ...(isSelected ? S.planOptionActive : {}),
        ...(isCurrent ? {
          opacity: 0.6
        } : {})
      },
      onClick: () => setSelectedPlanId(p.id)
    }, /*#__PURE__*/_react.default.createElement(_material.Radio, {
      checked: isSelected,
      size: "small",
      sx: {
        padding: 0
      }
    }), /*#__PURE__*/_react.default.createElement("div", {
      style: S.planOptionInfo
    }, /*#__PURE__*/_react.default.createElement("p", {
      style: S.planOptionName
    }, p.name), /*#__PURE__*/_react.default.createElement("p", {
      style: S.planOptionPrice
    }, p.billing_interval === "free" ? "Free" : `PKR ${parseInt(p.price).toFixed(0)} / ${p.billing_interval}`)), isCurrent && /*#__PURE__*/_react.default.createElement("span", {
      style: S.badgeMuted
    }, "Current"));
  })), /*#__PURE__*/_react.default.createElement("div", {
    style: S.modalFooter
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: S.modalCancelBtn,
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/_react.default.createElement("button", {
    style: {
      ...S.modalConfirmBtn,
      ...(!selectedPlanId || confirming ? S.modalConfirmBtnDisabled : {})
    },
    disabled: !selectedPlanId || confirming,
    onClick: () => onConfirm(vendor.id, selectedPlanId)
  }, confirming ? "Applying…" : "Apply")));
}
function MasterVendorsSubscriptionsPage() {
  const [loading, setLoading] = (0, _react.useState)(true);
  const [vendors, setVendors] = (0, _react.useState)(null);
  const [summary, setSummary] = (0, _react.useState)(null);
  const [search, setSearch] = (0, _react.useState)("");
  const [statusFilter, setStatusFilter] = (0, _react.useState)("");
  const [page, setPage] = (0, _react.useState)(1);
  const [modalVendor, setModalVendor] = (0, _react.useState)(null);
  const [confirming, setConfirming] = (0, _react.useState)(false);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  (0, _react.useEffect)(() => {
    fetchVendorsSubscriptions();
  }, [statusFilter, page]);
  const fetchVendorsSubscriptions = async searchOverride => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get("/getVendorSubscriptionsAdmin", {
        params: {
          search: searchOverride ?? search,
          status: statusFilter || undefined,
          page
        }
      });
      setVendors(data.vendors);
      setSummary(data.summary);
    } catch (error) {
      console.error("Failed to fetch vendor subscriptions:", error);
      showSnackbar("Failed to fetch vendor subscriptions", "error");
    } finally {
      setLoading(false);
    }
  };
  const handleSearchSubmit = e => {
    e.preventDefault();
    setPage(1);
    fetchVendorsSubscriptions(search);
  };
  const handleConfirmPlanChange = async (userId, planId) => {
    setConfirming(true);
    try {
      const {
        data
      } = await _axiosClient.default.post("/activateMembershipPlanAdmin", {
        user_id: userId,
        plan_id: planId
      });
      showSnackbar(data.message, "success");
      setModalVendor(null);
      fetchVendorsSubscriptions();
    } catch (err) {
      showSnackbar(err.response?.data?.message || "Failed to change plan", "error");
    } finally {
      setConfirming(false);
    }
  };
  const rows = vendors?.data || [];
  const currentPage = vendors?.current_page || 1;
  const lastPage = vendors?.last_page || 1;
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("h5", {
    style: S.title
  }, "Vendor Subscriptions"), /*#__PURE__*/_react.default.createElement("div", {
    style: S.headerActions
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null))), summary && /*#__PURE__*/_react.default.createElement("div", {
    style: S.statsRow
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/_react.default.createElement("p", {
    style: S.statLabel
  }, "Total Vendors"), /*#__PURE__*/_react.default.createElement("p", {
    style: S.statValue
  }, summary.total_vendors)), /*#__PURE__*/_react.default.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/_react.default.createElement("p", {
    style: S.statLabel
  }, "Active Subscriptions"), /*#__PURE__*/_react.default.createElement("p", {
    style: S.statValue
  }, summary.active_subscriptions)), /*#__PURE__*/_react.default.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/_react.default.createElement("p", {
    style: S.statLabel
  }, "Free Plan"), /*#__PURE__*/_react.default.createElement("p", {
    style: S.statValue
  }, summary.free_plan_vendors)), /*#__PURE__*/_react.default.createElement("div", {
    style: S.statCard
  }, /*#__PURE__*/_react.default.createElement("p", {
    style: S.statLabel
  }, "Expiring in 7 Days"), /*#__PURE__*/_react.default.createElement("p", {
    style: {
      ...S.statValue,
      color: summary.expiring_soon > 0 ? "#c0392b" : "#1a1a2e"
    }
  }, summary.expiring_soon))), /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleSearchSubmit,
    style: S.filtersRow
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    size: "small",
    placeholder: "Search by name or email",
    value: search,
    onChange: e => setSearch(e.target.value),
    sx: {
      width: "280px"
    }
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    select: true,
    size: "small",
    value: statusFilter,
    onChange: e => {
      setStatusFilter(e.target.value);
      setPage(1);
    },
    sx: {
      width: "180px"
    },
    SelectProps: {
      displayEmpty: true
    }
  }, STATUS_FILTERS.map(s => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: s.value,
    value: s.value
  }, s.label))), /*#__PURE__*/_react.default.createElement("button", {
    type: "submit",
    style: S.changePlanBtn
  }, "Search")), /*#__PURE__*/_react.default.createElement("div", {
    style: S.card
  }, /*#__PURE__*/_react.default.createElement("table", {
    style: S.table
  }, /*#__PURE__*/_react.default.createElement("thead", null, /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "#"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Vendor"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Email"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Stores"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Plan"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Status"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Period End"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Cancels at Period End"), /*#__PURE__*/_react.default.createElement("th", {
    style: S.th
  }, "Actions"))), /*#__PURE__*/_react.default.createElement("tbody", null, rows.length > 0 ? rows.map((vendor, i) => /*#__PURE__*/_react.default.createElement("tr", {
    key: vendor.id,
    style: {
      background: i % 2 === 0 ? "#fff" : "#fafaf8"
    }
  }, /*#__PURE__*/_react.default.createElement("td", {
    style: S.tdNum
  }, (currentPage - 1) * 15 + i + 1), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      fontWeight: 500
    }
  }, vendor.username), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, vendor.email), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, vendor.stores_count), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, vendor.plan?.name), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("span", {
    style: statusBadgeStyle(vendor.status)
  }, vendor.status)), /*#__PURE__*/_react.default.createElement("td", {
    style: {
      ...S.td,
      ...(vendor.is_expiring_soon ? S.expiringText : {})
    }
  }, formatDate(vendor.current_period_end), vendor.is_expiring_soon && ` (${vendor.days_until_expiry}d left)`), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, vendor.cancel_at_period_end ? "Yes" : "No"), /*#__PURE__*/_react.default.createElement("td", {
    style: S.td
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: S.changePlanBtn,
    onClick: () => setModalVendor(vendor)
  }, "Change Plan")))) : /*#__PURE__*/_react.default.createElement("tr", null, /*#__PURE__*/_react.default.createElement("td", {
    colSpan: 9,
    style: {
      ...S.td,
      textAlign: "center",
      color: "#aaa",
      padding: "32px"
    }
  }, "No vendors found")))), lastPage > 1 && /*#__PURE__*/_react.default.createElement("div", {
    style: S.paginationRow
  }, /*#__PURE__*/_react.default.createElement("button", {
    style: {
      ...S.pageBtn,
      ...(currentPage <= 1 ? S.pageBtnDisabled : {})
    },
    disabled: currentPage <= 1,
    onClick: () => setPage(p => p - 1)
  }, "Previous"), /*#__PURE__*/_react.default.createElement("span", {
    style: {
      fontSize: "12px",
      color: "#888",
      alignSelf: "center"
    }
  }, "Page ", currentPage, " of ", lastPage), /*#__PURE__*/_react.default.createElement("button", {
    style: {
      ...S.pageBtn,
      ...(currentPage >= lastPage ? S.pageBtnDisabled : {})
    },
    disabled: currentPage >= lastPage,
    onClick: () => setPage(p => p + 1)
  }, "Next")))), /*#__PURE__*/_react.default.createElement(ChangePlanModal, {
    open: !!modalVendor,
    vendor: modalVendor,
    onClose: () => setModalVendor(null),
    onConfirm: handleConfirmPlanChange,
    confirming: confirming
  }));
}
var _default = exports.default = MasterVendorsSubscriptionsPage;