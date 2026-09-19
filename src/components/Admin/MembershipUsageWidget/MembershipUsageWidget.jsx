import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, IconButton, Radio } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axiosClient from "../../../axios-client";
import { ROUTES } from "../../../routes";
import { useSnackbar } from "../../../contexts/SnackBarContext";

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
  goldSoft: "#F6EBD9",
};

const S = {
  panel: {
    background: C.card,
    borderRadius: "18px",
    border: `1px solid ${C.sand}`,
    padding: "24px",
    overflow: "hidden",
    marginTop: "20px",
  },
  panelHeaderRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: "18px",
  },
  panelTitle: {
    fontFamily: "'Fraunces', serif",
    fontSize: "20px",
    fontWeight: 600,
    color: C.ink,
    margin: 0,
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
    letterSpacing: "0.04em",
  },
  metricRow: { marginBottom: "18px" },
  metricRowLast: { marginBottom: 0 },
  metricHeadRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: "8px",
  },
  metricLabel: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "12px",
    fontWeight: 600,
    color: C.inkMuted,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    margin: 0,
  },
  metricValue: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: "12px",
    fontWeight: 600,
    color: C.ink,
    margin: 0,
  },
  track: {
    width: "100%",
    height: "8px",
    borderRadius: "999px",
    background: C.canvas,
    border: `1px solid ${C.sand}`,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: "999px",
    transition: "width 0.3s ease",
  },
  unlimitedNote: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "11px",
    color: C.sage,
    margin: "6px 0 0",
  },
  upgradeBanner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginTop: "20px",
    padding: "14px 16px",
    borderRadius: "14px",
    background: C.goldSoft,
  },
  upgradeText: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "12px",
    color: C.ink,
    margin: 0,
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
    whiteSpace: "nowrap",
  },
  skeleton: { padding: "12px 0" },

  // ---- Upgrade modal ----
  modalPaper: {
    borderRadius: "18px",
    border: `1px solid ${C.sand}`,
    background: C.card,
    maxWidth: "480px",
    width: "100%",
  },
  modalHeaderRow: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: "24px 24px 0 24px",
  },
  modalTitle: {
    fontFamily: "'Fraunces', serif",
    fontSize: "22px",
    fontWeight: 600,
    color: C.ink,
    margin: 0,
  },
  modalSubtitle: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "13px",
    color: C.inkMuted,
    margin: "6px 0 0",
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
    transition: "border-color 0.2s ease, background 0.2s ease",
  },
  planOptionActive: {
    borderColor: C.rose,
    background: C.roseSoft,
  },
  planOptionDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
  planOptionInfo: { flex: 1 },
  planOptionName: {
    fontFamily: "'Work Sans', sans-serif",
    fontSize: "14px",
    fontWeight: 600,
    color: C.ink,
    margin: 0,
  },
  planOptionPrice: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: "12px",
    color: C.inkMuted,
    margin: "2px 0 0",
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
    letterSpacing: "0.04em",
  },
  modalFooter: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    padding: "20px 24px 24px 24px",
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
    cursor: "pointer",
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
    cursor: "pointer",
  },
  modalConfirmBtnDisabled: {
    background: C.sand,
    cursor: "not-allowed",
  },
};

function barColor(used, limit) {
  if (limit === null || limit === undefined) return C.sage;
  const ratio = limit === 0 ? 1 : used / limit;
  if (ratio >= 1) return C.rose;
  if (ratio >= 0.75) return C.gold;
  return C.sage;
}

function UsageMeter({ label, used, limit }) {
  const isUnlimited = limit === null || limit === undefined;
  const pct = isUnlimited
    ? 100
    : Math.min(100, (used / Math.max(limit, 1)) * 100);
  const color = barColor(used, limit);

  return (
    <div style={S.metricRow}>
      <div style={S.metricHeadRow}>
        <p style={S.metricLabel}>{label}</p>
        <p style={S.metricValue}>
          {isUnlimited ? `${used} used` : `${used} / ${limit}`}
        </p>
      </div>
      <div style={S.track}>
        <div style={{ ...S.fill, width: `${pct}%`, background: color }} />
      </div>
      {isUnlimited && <p style={S.unlimitedNote}>Unlimited on your plan</p>}
    </div>
  );
}

function UpgradeModal({ open, onClose, currentPlanId, onConfirm, confirming }) {
  const [plans, setPlans] = useState([]);
  const [loadingPlans, setLoadingPlans] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  useEffect(() => {
    if (!open) return;
    const fetchPlans = async () => {
      setLoadingPlans(true);
      try {
        const { data } = await axiosClient.get("/getMembershipPlans");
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

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{ style: S.modalPaper }}
    >
      <div style={S.modalHeaderRow}>
        <div>
          <h3 style={S.modalTitle}>Choose a plan</h3>
          <p style={S.modalSubtitle}>
            Upgrade to unlock more stores, services, and bundles.
          </p>
        </div>
        <IconButton onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </div>

      <DialogContent>
        {loadingPlans ? (
          <p
            style={{
              fontFamily: "'Work Sans', sans-serif",
              fontSize: "13px",
              color: C.inkMuted,
            }}
          >
            Loading plans…
          </p>
        ) : (
          plans.map((p) => {
            const isCurrent = p.id === currentPlanId;
            const isSelected = p.id === selectedPlanId;
            const isDisabled = isCurrent || p.is_active !== true;

            return (
              <div
                key={p.id}
                style={{
                  ...S.planOption,
                  ...(isSelected ? S.planOptionActive : {}),
                  ...(isDisabled ? S.planOptionDisabled : {}),
                }}
                onClick={() => !isDisabled && setSelectedPlanId(p.id)}
              >
                <Radio
                  checked={isSelected}
                  disabled={isDisabled}
                  size="small"
                  sx={{
                    color: C.sand,
                    "&.Mui-checked": { color: C.rose },
                    padding: 0,
                  }}
                />
                <div style={S.planOptionInfo}>
                  <p style={S.planOptionName}>{p.name}</p>
                  <p style={S.planOptionPrice}>
                    {p.billing_interval === "free"
                      ? "Free"
                      : `PKR ${parseInt(p.price).toFixed(0)} / ${p.billing_interval}`}
                  </p>
                </div>
                {isCurrent && <span style={S.currentPill}>Current plan</span>}
                {!isCurrent && p.is_active !== true && (
                  <span style={S.currentPill}>Coming soon</span>
                )}
              </div>
            );
          })
        )}
      </DialogContent>

      <div style={S.modalFooter}>
        <button style={S.modalCancelBtn} onClick={onClose}>
          Cancel
        </button>
        <button
          style={{
            ...S.modalConfirmBtn,
            ...(!selectedPlanId || confirming ? S.modalConfirmBtnDisabled : {}),
          }}
          disabled={!selectedPlanId || confirming}
          onClick={() => onConfirm(selectedPlanId)}
        >
          {confirming ? "Activating…" : "Confirm"}
        </button>
      </div>
    </Dialog>
  );
}

function MembershipUsageWidget({ userId }) {
  const [loading, setLoading] = useState(true);
  const [usage, setUsage] = useState(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const { showSnackbar } = useSnackbar();

  const fetchUsage = async () => {
    setLoading(true);
    try {
      const { data } = await axiosClient.get(`/getMembershipUsage/${userId}`);
      setUsage(data);
    } catch (error) {
      console.error("Failed to fetch membership usage:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (userId) fetchUsage();
  }, [userId]);

  const handleUpgrade = async (planId) => {
    setConfirming(true);
    try {
      const { data } = await axiosClient.post("/activateMembershipPlan", {
        plan_id: planId,
      });
      await fetchUsage();
      showSnackbar(data.message, "success");
      setShowUpgradeModal(false);
    } catch (err) {
      showSnackbar(
        err.response?.data?.message || "Failed to activate plan",
        "error",
      );
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <div style={S.panel}>
        <div style={S.panelHeaderRow}>
          <h2 style={S.panelTitle}>Your plan</h2>
        </div>
        <div style={S.skeleton}>
          <p
            style={{
              fontFamily: "'Work Sans', sans-serif",
              fontSize: "13px",
              color: C.inkMuted,
            }}
          >
            Loading usage…
          </p>
        </div>
      </div>
    );
  }

  if (!usage) return null;

  const { plan, stores, portfolio_images, services, bundles } = usage;
  const metrics = [stores, portfolio_images, services, bundles].filter(Boolean);
  const nearingLimit = metrics.some(
    (m) =>
      m.limit !== null &&
      m.limit !== undefined &&
      m.used / Math.max(m.limit, 1) >= 0.75,
  );

  return (
    <div style={S.panel}>
      <div style={S.panelHeaderRow}>
        <h2 style={S.panelTitle}>Your plan</h2>
        <span style={S.planBadge}>{plan?.name}</span>
      </div>

      <UsageMeter label="Stores" used={stores.used} limit={stores.limit} />
      <UsageMeter
        label="Portfolio Images"
        used={portfolio_images.used}
        limit={portfolio_images.limit}
      />
      <UsageMeter
        label="Services"
        used={services.used}
        limit={services.limit}
      />
      {bundles && (
        <div style={S.metricRowLast}>
          <UsageMeter
            label="Bundles"
            used={bundles.used}
            limit={bundles.limit}
          />
        </div>
      )}

      {nearingLimit && plan?.slug !== "premium" && (
        <div style={S.upgradeBanner}>
          <p style={S.upgradeText}>You're approaching your plan's limits.</p>
          <button
            onClick={() => setShowUpgradeModal(true)}
            style={S.upgradeBtn}
          >
            Upgrade
          </button>
        </div>
      )}

      <UpgradeModal
        open={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        currentPlanId={plan?.id}
        onConfirm={handleUpgrade}
        confirming={confirming}
      />
    </div>
  );
}

export default MembershipUsageWidget;