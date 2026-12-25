"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _material = require("@mui/material");
var _Close = _interopRequireDefault(require("@mui/icons-material/Close"));
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _routes = require("../../../routes");
var _SnackBarContext = require("../../../contexts/SnackBarContext");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
// ---- Design tokens (matches Vendor Dashboard) ----
const C = {
  ink: "#241623",
  inkMuted: "#7A6A78",
  canvas: "#FAF5F1",
  card: "#FFFFFF",
  rose: "#A73B58",
  roseSoft: "#F3E1E6",
  sage: "#6E8F74",
  sageSoft: "#E7EEE7",
  sand: "#E6DAD1",
  gold: "#C08A3E",
  goldSoft: "#F6EBD9"
};
const S = {
  panel: {
    background: C.card,
    borderRadius: "18px",
    border: `1px solid ${C.sand}`,
    padding: "24px",
    overflow: "hidden",
    marginTop: "20px"
  },
  panelHeaderRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: "18px"
  },
  panelTitle: {
    fontFamily: "'Fraunces', serif",
    fontSize: "20px",
    fontWeight: 600,
    color: C.ink,
    margin: 0
  },
  planBadge: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "11px",
    fontWeight: 600,
    color: C.rose,
    background: C.roseSoft,
    padding: "4px 12px",
    borderRadius: "999px",
    textTransform: "uppercase",
    letterSpacing: "0.04em"
  },
  metricRow: {
    marginBottom: "18px"
  },
  metricRowLast: {
    marginBottom: 0
  },
  metricHeadRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: "8px"
  },
  metricLabel: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "12px",
    fontWeight: 600,
    color: C.inkMuted,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    margin: 0
  },
  metricValue: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: "12px",
    fontWeight: 600,
    color: C.ink,
    margin: 0
  },
  track: {
    width: "100%",
    height: "8px",
    borderRadius: "999px",
    background: C.canvas,
    border: `1px solid ${C.sand}`,
    overflow: "hidden"
  },
  fill: {
    height: "100%",
    borderRadius: "999px",
    transition: "width 0.3s ease"
  },
  unlimitedNote: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "11px",
    color: C.sage,
    margin: "6px 0 0"
  },
  upgradeBanner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginTop: "20px",
    padding: "14px 16px",
    borderRadius: "14px",
    background: C.goldSoft
  },
  upgradeText: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "12px",
    color: C.ink,
    margin: 0
  },
  upgradeBtn: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "12px",
    fontWeight: 600,
    color: "#fff",
    background: C.gold,
    border: "none",
    borderRadius: "999px",
    padding: "8px 16px",
    cursor: "pointer",
    textDecoration: "none",
    whiteSpace: "nowrap"
  },
  skeleton: {
    padding: "12px 0"
  },
  // ---- Upgrade modal ----
  modalPaper: {
    borderRadius: "18px",
    border: `1px solid ${C.sand}`,
    background: C.card,
    maxWidth: "480px",
    width: "100%"
  },
  modalHeaderRow: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: "24px 24px 0 24px"
  },
  modalTitle: {
    fontFamily: "'Fraunces', serif",
    fontSize: "22px",
    fontWeight: 600,
    color: C.ink,
    margin: 0
  },
  modalSubtitle: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "13px",
    color: C.inkMuted,
    margin: "6px 0 0"
  },
  planOption: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "14px 16px",
    borderRadius: "14px",
    border: `1px solid ${C.sand}`,
    marginTop: "12px",
    cursor: "pointer",
    transition: "border-color 0.2s ease, background 0.2s ease"
  },
  planOptionActive: {
    borderColor: C.rose,
    background: C.roseSoft
  },
  planOptionDisabled: {
    opacity: 0.5,
    cursor: "not-allowed"
  },
  planOptionInfo: {
    flex: 1
  },
  planOptionName: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "14px",
    fontWeight: 600,
    color: C.ink,
    margin: 0
  },
  planOptionPrice: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: "12px",
    color: C.inkMuted,
    margin: "2px 0 0"
  },
  currentPill: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "10px",
    fontWeight: 600,
    color: C.sage,
    background: C.sageSoft,
    padding: "2px 8px",
    borderRadius: "999px",
    textTransform: "uppercase",
    letterSpacing: "0.04em"
  },
  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    padding: "20px 24px 24px 24px"
  },
  modalCancelBtn: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "13px",
    fontWeight: 600,
    color: C.inkMuted,
    background: "transparent",
    border: `1px solid ${C.sand}`,
    borderRadius: "999px",
    padding: "10px 20px",
    cursor: "pointer"
  },
  modalConfirmBtn: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "13px",
    fontWeight: 600,
    color: "#fff",
    background: C.rose,
    border: "none",
    borderRadius: "999px",
    padding: "10px 24px",
    cursor: "pointer"
  },
  modalConfirmBtnDisabled: {
    background: C.sand,
    cursor: "not-allowed"
  }
};
function barColor(used, limit) {
  if (limit === null || limit === undefined) return C.sage;
  const ratio = limit === 0 ? 1 : used / limit;
  if (ratio >= 1) return C.rose;
  if (ratio >= 0.75) return C.gold;
  return C.sage;
}
function UsageMeter({
  label,
  used,
  limit
}) {
  const isUnlimited = limit === null || limit === undefined;
  const pct = isUnlimited ? 100 : Math.min(100, used / Math.max(limit, 1) * 100);
  const color = barColor(used, limit);
  return /*#__PURE__*/_react.default.createElement("div", {
    style: S.metricRow
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.metricHeadRow
  }, /*#__PURE__*/_react.default.createElement("p", {
    style: S.metricLabel
  }, label), /*#__PURE__*/_react.default.createElement("p", {
    style: S.metricValue
  }, isUnlimited ? `${used} used` : `${used} / ${limit}`)), /*#__PURE__*/_react.default.createElement("div", {
    style: S.track
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: {
      ...S.fill,
      width: `${pct}%`,
      background: color
    }
  })), isUnlimited && /*#__PURE__*/_react.default.createElement("p", {
    style: S.unlimitedNote
  }, "Unlimited on your plan"));
}
function UpgradeModal({
  open,
  onClose,
  currentPlanId,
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
  }, "Choose a plan"), /*#__PURE__*/_react.default.createElement("p", {
    style: S.modalSubtitle
  }, "Upgrade to unlock more stores, services, and bundles.")), /*#__PURE__*/_react.default.createElement(_material.IconButton, {
    onClick: onClose,
    size: "small"
  }, /*#__PURE__*/_react.default.createElement(_Close.default, {
    fontSize: "small"
  }))), /*#__PURE__*/_react.default.createElement(_material.DialogContent, null, loadingPlans ? /*#__PURE__*/_react.default.createElement("p", {
    style: {
      fontFamily: "'Work Sans', sans-serif",
      fontSize: "13px",
      color: C.inkMuted
    }
  }, "Loading plans\u2026") : plans.map(p => {
    const isCurrent = p.id === currentPlanId;
    const isSelected = p.id === selectedPlanId;
    const isDisabled = isCurrent || p.is_active !== true;
    return /*#__PURE__*/_react.default.createElement("div", {
      key: p.id,
      style: {
        ...S.planOption,
        ...(isSelected ? S.planOptionActive : {}),
        ...(isDisabled ? S.planOptionDisabled : {})
      },
      onClick: () => !isDisabled && setSelectedPlanId(p.id)
    }, /*#__PURE__*/_react.default.createElement(_material.Radio, {
      checked: isSelected,
      disabled: isDisabled,
      size: "small",
      sx: {
        color: C.sand,
        "&.Mui-checked": {
          color: C.rose
        },
        padding: 0
      }
    }), /*#__PURE__*/_react.default.createElement("div", {
      style: S.planOptionInfo
    }, /*#__PURE__*/_react.default.createElement("p", {
      style: S.planOptionName
    }, p.name), /*#__PURE__*/_react.default.createElement("p", {
      style: S.planOptionPrice
    }, p.billing_interval === "free" ? "Free" : `PKR ${parseInt(p.price).toFixed(0)} / ${p.billing_interval}`)), isCurrent && /*#__PURE__*/_react.default.createElement("span", {
      style: S.currentPill
    }, "Current plan"), !isCurrent && p.is_active !== true && /*#__PURE__*/_react.default.createElement("span", {
      style: S.currentPill
    }, "Coming soon"));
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
    onClick: () => onConfirm(selectedPlanId)
  }, confirming ? "Activating…" : "Confirm")));
}
function MembershipUsageWidget({
  userId
}) {
  const [loading, setLoading] = (0, _react.useState)(true);
  const [usage, setUsage] = (0, _react.useState)(null);
  const [showUpgradeModal, setShowUpgradeModal] = (0, _react.useState)(false);
  const [confirming, setConfirming] = (0, _react.useState)(false);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const fetchUsage = async () => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getMembershipUsage/${userId}`);
      setUsage(data);
    } catch (error) {
      console.error("Failed to fetch membership usage:", error);
    } finally {
      setLoading(false);
    }
  };
  (0, _react.useEffect)(() => {
    if (userId) fetchUsage();
  }, [userId]);
  const handleUpgrade = async planId => {
    setConfirming(true);
    try {
      const {
        data
      } = await _axiosClient.default.post("/activateMembershipPlan", {
        plan_id: planId
      });
      await fetchUsage();
      showSnackbar(data.message, "success");
      setShowUpgradeModal(false);
    } catch (err) {
      showSnackbar(err.response?.data?.message || "Failed to activate plan", "error");
    } finally {
      setConfirming(false);
    }
  };
  if (loading) {
    return /*#__PURE__*/_react.default.createElement("div", {
      style: S.panel
    }, /*#__PURE__*/_react.default.createElement("div", {
      style: S.panelHeaderRow
    }, /*#__PURE__*/_react.default.createElement("h2", {
      style: S.panelTitle
    }, "Your plan")), /*#__PURE__*/_react.default.createElement("div", {
      style: S.skeleton
    }, /*#__PURE__*/_react.default.createElement("p", {
      style: {
        fontFamily: "'Work Sans', sans-serif",
        fontSize: "13px",
        color: C.inkMuted
      }
    }, "Loading usage\u2026")));
  }
  if (!usage) return null;
  const {
    plan,
    stores,
    portfolio_images,
    services,
    bundles
  } = usage;
  const metrics = [stores, portfolio_images, services, bundles].filter(Boolean);
  const nearingLimit = metrics.some(m => m.limit !== null && m.limit !== undefined && m.used / Math.max(m.limit, 1) >= 0.75);
  return /*#__PURE__*/_react.default.createElement("div", {
    style: S.panel
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.panelHeaderRow
  }, /*#__PURE__*/_react.default.createElement("h2", {
    style: S.panelTitle
  }, "Your plan"), /*#__PURE__*/_react.default.createElement("span", {
    style: S.planBadge
  }, plan?.name)), /*#__PURE__*/_react.default.createElement(UsageMeter, {
    label: "Stores",
    used: stores.used,
    limit: stores.limit
  }), /*#__PURE__*/_react.default.createElement(UsageMeter, {
    label: "Portfolio Images",
    used: portfolio_images.used,
    limit: portfolio_images.limit
  }), /*#__PURE__*/_react.default.createElement(UsageMeter, {
    label: "Services",
    used: services.used,
    limit: services.limit
  }), bundles && /*#__PURE__*/_react.default.createElement("div", {
    style: S.metricRowLast
  }, /*#__PURE__*/_react.default.createElement(UsageMeter, {
    label: "Bundles",
    used: bundles.used,
    limit: bundles.limit
  })), nearingLimit && plan?.slug !== "premium" && /*#__PURE__*/_react.default.createElement("div", {
    style: S.upgradeBanner
  }, /*#__PURE__*/_react.default.createElement("p", {
    style: S.upgradeText
  }, "You're approaching your plan's limits."), /*#__PURE__*/_react.default.createElement("button", {
    onClick: () => setShowUpgradeModal(true),
    style: S.upgradeBtn
  }, "Upgrade")), /*#__PURE__*/_react.default.createElement(UpgradeModal, {
    open: showUpgradeModal,
    onClose: () => setShowUpgradeModal(false),
    currentPlanId: plan?.id,
    onConfirm: handleUpgrade,
    confirming: confirming
  }));
}
var _default = exports.default = MembershipUsageWidget;