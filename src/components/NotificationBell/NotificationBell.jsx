import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Badge, IconButton, Popover, CircularProgress,
} from "@mui/material";
import NotificationsNoneRounded from "@mui/icons-material/NotificationsNoneRounded";
import EventAvailableRounded from "@mui/icons-material/EventAvailableRounded";
import EventBusyRounded from "@mui/icons-material/EventBusyRounded";
import StarRounded from "@mui/icons-material/StarRounded";
import CategoryRounded from "@mui/icons-material/CategoryRounded";
import WorkspacePremiumRounded from "@mui/icons-material/WorkspacePremiumRounded";
import StorefrontRounded from "@mui/icons-material/StorefrontRounded";
import PersonAddAlt1Rounded from "@mui/icons-material/PersonAddAlt1Rounded";
import MailOutlineRounded from "@mui/icons-material/MailOutlineRounded";
import { useSnackbar } from "notistack";
import axiosClient from "../../axios-client";
import "./NotificationBell.scss";
import { ROUTES } from "../../routes";

const POLL_MS = 30000;

const typeMeta = (type = "") => {
  if (type === "booking.cancelled") return { Icon: EventBusyRounded, tone: "danger" };
  if (type.startsWith("booking.")) return { Icon: EventAvailableRounded, tone: "rose" };
  if (type.startsWith("review.")) return { Icon: StarRounded, tone: "gold" };
  if (type.startsWith("category.")) return { Icon: CategoryRounded, tone: "sage" };
  if (type.startsWith("membership.")) return { Icon: WorkspacePremiumRounded, tone: "plum" };
  if (type.startsWith("store.")) return { Icon: StorefrontRounded, tone: "sage" };
if (type.startsWith("vendor.")) return { Icon: PersonAddAlt1Rounded, tone: "plum" };
if (type.startsWith("inquiry.")) return { Icon: MailOutlineRounded, tone: "gold" };
  return { Icon: NotificationsNoneRounded, tone: "rose" };
};

const routeFor = (n, variant) => {
    if (variant === "admin") return adminRouteFor(n);
  const type = n.data?.type || "";
  const storeId = n.data?.data?.store_id;

  if (type.startsWith("booking.")) {
    return storeId ? ROUTES.getAdminBookings(storeId) : ROUTES.adminStores;
  }
  if (type.startsWith("review.")) {
    return storeId ? ROUTES.getAdminReviews(storeId) : ROUTES.adminStores;
  }
  if (type.startsWith("category.")) return null;
  if (type.startsWith("membership.")) return ROUTES.pricing;

  return null;
};
const adminRouteFor = (n) => {
  const type = n.data?.type || "";
  if (type.startsWith("store.")) return ROUTES.masterAdminStores;
  if (type.startsWith("review.")) return ROUTES.masterAdminReviews;
  if (type.startsWith("membership.")) return ROUTES.masterAdminVendorsSubscriptions;
  if (type.startsWith("vendor.")) return ROUTES.masterAdminUsers;
  if (type.startsWith("inquiry.")) return ROUTES.masterAdminInqueries;
  return null;
};

const timeAgo = (iso) => {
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

export default function NotificationBell( {variant = "vendor" }) {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const [anchorEl, setAnchorEl] = useState(null);
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const prevCount = useRef(0);

  const fetchCount = useCallback(async () => {
    try {
      const { data } = await axiosClient.get("/notifications/unread-count");
      setCount(data.count);
    } catch {
      /* silent: polling should never spam errors */
    }
  }, []);

  const fetchPage = useCallback(async (p = 1) => {
    setLoading(true);
    try {
      const { data } = await axiosClient.get(`/notifications?page=${p}`);
      setItems((prev) => (p === 1 ? data.data : [...prev, ...data.data]));
      setPage(data.current_page);
      setLastPage(data.last_page);
    } catch {
      enqueueSnackbar("Could not load notifications", { variant: "error" });
    } finally {
      setLoading(false);
    }
  }, [enqueueSnackbar]);

  // Poll unread count; pause while tab is hidden
  useEffect(() => {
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
  useEffect(() => {
    if (anchorEl && count > prevCount.current) fetchPage(1);
    prevCount.current = count;
  }, [count, anchorEl, fetchPage]);

  const handleOpen = (e) => {
    setAnchorEl(e.currentTarget);
    fetchPage(1);
  };

  const handleClick = async (n) => {
    if (!n.read_at) {
      setItems((prev) => prev.map((i) => (i.id === n.id ? { ...i, read_at: new Date().toISOString() } : i)));
      setCount((c) => Math.max(0, c - 1));
      axiosClient.post(`/notifications/${n.id}/read`).catch(fetchCount);
    }
    const to = routeFor(n, variant);
    if (to) {
      setAnchorEl(null);
      navigate(to);
    }
  };

  const markAllRead = async () => {
    try {
      await axiosClient.post("/notifications/read-all");
      setItems((prev) => prev.map((i) => ({ ...i, read_at: i.read_at || new Date().toISOString() })));
      setCount(0);
    } catch {
      enqueueSnackbar("Could not mark all as read", { variant: "error" });
    }
  };

  return (
    <>
      <IconButton onClick={handleOpen} className="bt-notif__bell" aria-label="Notifications">
        <Badge badgeContent={count} max={99} classes={{ badge: "bt-notif__badge" }}>
          <NotificationsNoneRounded />
        </Badge>
      </IconButton>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ paper: { className: "bt-notif__paper" } }}
      >
        <div className="bt-notif__head">
          <h4>Notifications</h4>
          <button className="bt-notif__link" onClick={markAllRead} disabled={count === 0}>
            Mark all as read
          </button>
        </div>

        <div className="bt-notif__list">
          {loading && items.length === 0 && (
            <div className="bt-notif__state"><CircularProgress size={22} /></div>
          )}

          {!loading && items.length === 0 && (
            <div className="bt-notif__state">You're all caught up.</div>
          )}

          {items.map((n) => {
            const { Icon, tone } = typeMeta(n.data?.type);
            return (
              <button
                key={n.id}
                className={`bt-notif__item ${n.read_at ? "" : "is-unread"}`}
                onClick={() => handleClick(n)}
              >
                <span className={`bt-notif__icon bt-notif__icon--${tone}`}><Icon fontSize="small" /></span>
                <span className="bt-notif__body">
                  <span className="bt-notif__title">{n.data?.title}</span>
                  <span className="bt-notif__msg">{n.data?.message}</span>
                  <span className="bt-notif__time">{timeAgo(n.created_at)}</span>
                </span>
                {!n.read_at && <span className="bt-notif__dot" />}
              </button>
            );
          })}

          {page < lastPage && (
            <button className="bt-notif__more" onClick={() => fetchPage(page + 1)} disabled={loading}>
              {loading ? "Loading..." : "Load more"}
            </button>
          )}
        </div>
      </Popover>
    </>
  );
}