"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _Layout = _interopRequireDefault(require("../Layout/Layout"));
var _Loader = _interopRequireDefault(require("../../Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _BackButton = _interopRequireDefault(require("../../BackButton/BackButton"));
var _reactRouterDom = require("react-router-dom");
var _react2 = _interopRequireDefault(require("@fullcalendar/react"));
var _daygrid = _interopRequireDefault(require("@fullcalendar/daygrid"));
var _timegrid = _interopRequireDefault(require("@fullcalendar/timegrid"));
var _interaction = _interopRequireDefault(require("@fullcalendar/interaction"));
var _SnackBarContext = require("../../../contexts/SnackBarContext");
var _BookingDetailsModal = _interopRequireDefault(require("../BookingDetailsModal/BookingDetailsModal"));
var _ReloadButton = _interopRequireDefault(require("../../ReloadButton/ReloadButton"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function AdminBookingsPage() {
  const {
    storeId
  } = (0, _reactRouterDom.useParams)();
  const [loading, setLoading] = (0, _react.useState)(true);
  const [open, setOpen] = (0, _react.useState)(true);
  const [bookings, setBookings] = (0, _react.useState)([]);
  const [events, setEvents] = (0, _react.useState)([]);
  const [alertMessage, setAlertMessage] = (0, _react.useState)("");
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [alertMessageType, setAlertMessageType] = (0, _react.useState)("");
  const [selectedEvent, setSelectedEvent] = (0, _react.useState)(null);
  (0, _react.useEffect)(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, alertMessageType);
    }
  }, [alertMessage]);
  const getRandomLightColor = () => {
    const r = Math.floor(180 + Math.random() * 75);
    const g = Math.floor(180 + Math.random() * 75);
    const b = Math.floor(180 + Math.random() * 75);
    const toHex = c => c.toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };
  (0, _react.useEffect)(() => {
    fetchStoreBookings();
  }, []);
  const fetchStoreBookings = async () => {
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.get(`/getBooking/${storeId}`);
      if (data.success) {
        setBookings(data.bookings);
        const formatted = data.bookings.map(booking => {
          const start = new Date(`${booking.booking_date}T${booking.booking_time}`);
          let etaMinutes = 0;
          if (booking.service?.eta) {
            const etaStr = booking.service.eta.toLowerCase();
            if (etaStr.includes("hr")) {
              etaMinutes += parseInt(etaStr) * 60;
            }
            if (etaStr.includes("min")) {
              etaMinutes += parseInt(etaStr);
            }
          }
          const end = new Date(start.getTime() + etaMinutes * 60000);
          const color = getRandomLightColor();
          return {
            id: booking.id,
            title: booking.service?.title || "Booking",
            start,
            end,
            allDay: false,
            color: color,
            textColor: "#000",
            extendedProps: {
              username: booking.user?.username || "Guest",
              worker: booking.worker?.username || "Not assigned",
              booking: booking
            }
          };
        });
        setEvents(formatted);
        _axiosClient.default.post(`/updateBookingSeen/${storeId}`);
      }
    } catch (error) {
      console.error("Failed to fetch services:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleStatusChange = (newStatus, fetch = true) => {
    setAlertMessage(newStatus.message);
    if (newStatus.success) {
      setAlertMessageType("success");
    } else {
      setAlertMessageType("error");
    }
    if (fetch) {
      fetchStoreBookings();
    }
    const timer = setTimeout(() => {
      setAlertMessage("");
      setAlertMessageType("");
    }, 3000);
    return () => clearTimeout(timer);
  };
  const handleStatusChangeStatus = async (id, newStatus) => {
    setLoading(true);
    try {
      const payload = {
        status: newStatus
      };
      const {
        data
      } = await _axiosClient.default.put(`/updateBookingStatus/${id}`, payload);
      setLoading(false);
      handleStatusChange(data);
    } catch (error) {
      console.error("Error updating booking status ", error);
      setLoading(false);
    }
  };
  const handleEventClick = clickInfo => {
    setSelectedEvent(clickInfo.event);
    let booking = null;
    if (clickInfo.event) {
      booking = clickInfo.event.extendedProps.booking;
    }
    setOpen(true);
  };
  const calendarRef = (0, _react.useRef)(null);

  // add this effect after fetchStoreBookings sets events:
  (0, _react.useEffect)(() => {
    if (!calendarRef.current) return;
    const calendarApi = calendarRef.current.getApi();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const pendingPast = bookings.filter(b => {
      const d = new Date(b.booking_date);
      return d < today && b.status === "pending";
    }).length;
    const pendingFuture = bookings.filter(b => {
      const d = new Date(b.booking_date);
      return d >= today && b.status === "pending";
    }).length;

    // inject badges into toolbar
    const toolbar = document.querySelector(".fc-toolbar");
    if (!toolbar) return;

    // remove old badges if re-rendering
    document.querySelectorAll(".booking-badge").forEach(el => el.remove());
    const prevBtn = document.querySelector(".fc-prev-button");
    const nextBtn = document.querySelector(".fc-next-button");
    if (prevBtn && pendingPast > 0) {
      const badge = document.createElement("span");
      badge.className = "booking-badge past-badge";
      badge.innerText = pendingPast;
      prevBtn.style.position = "relative";
      prevBtn.appendChild(badge);
    }
    if (nextBtn && pendingFuture > 0) {
      const badge = document.createElement("span");
      badge.className = "booking-badge future-badge";
      badge.innerText = pendingFuture;
      nextBtn.style.position = "relative";
      nextBtn.appendChild(badge);
    }
  }, [bookings]);
  const renderEventContent = eventInfo => {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "p-1 text-xs"
    }, /*#__PURE__*/_react.default.createElement("b", null, eventInfo.event.title), /*#__PURE__*/_react.default.createElement("div", null, new Date(`1970-01-01T${eventInfo.event.extendedProps.booking?.booking_time}`).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    }), " - ", new Date(`1970-01-01T${eventInfo.event.extendedProps.booking?.booking_time_end}`).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    })), /*#__PURE__*/_react.default.createElement("div", null, "User: ", eventInfo.event.extendedProps.username), /*#__PURE__*/_react.default.createElement("div", null, "Worker: ", eventInfo.event.extendedProps.worker), /*#__PURE__*/_react.default.createElement("div", null, "Status:", " ", /*#__PURE__*/_react.default.createElement("span", {
      style: {
        color: eventInfo.event.extendedProps.booking?.status === "pending" ? "#ff7800" : eventInfo.event.extendedProps.booking?.status === "completed" ? "green" : "red"
      }
    }, eventInfo.event.extendedProps.booking?.status)), /*#__PURE__*/_react.default.createElement("div", null, eventInfo.event.extendedProps.booking?.is_seen == "false" && /*#__PURE__*/_react.default.createElement("span", {
      style: {
        color: "red"
      }
    }, "New")));
  };
  // const [calendarView, setCalendarView] = useState(
  //   window.innerWidth < 768 ? "listWeek" : "dayGridMonth"
  // );
  // useEffect(() => {
  //   const handleResize = () => {
  //     setCalendarView(window.innerWidth < 768 ? "listWeek" : "dayGridMonth");
  //   };
  //   window.addEventListener("resize", handleResize);
  //   return () => window.removeEventListener("resize", handleResize);
  // }, []);
  return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_Layout.default, null, selectedEvent && /*#__PURE__*/_react.default.createElement(_BookingDetailsModal.default, {
    open: open,
    onClose: () => setOpen(false),
    booking: selectedEvent.extendedProps.booking,
    handleStatusChangeStatus: handleStatusChangeStatus
  }), /*#__PURE__*/_react.default.createElement("div", {
    className: "container-fluid dashboard-content"
  }, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement(_material.Stack, {
    direction: "row",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 2
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h4"
  }, "Bookings ", /*#__PURE__*/_react.default.createElement(_ReloadButton.default, {
    onReload: fetchStoreBookings
  })), /*#__PURE__*/_react.default.createElement(_material.Stack, {
    direction: "row",
    gap: 2
  }, /*#__PURE__*/_react.default.createElement(_BackButton.default, null))), /*#__PURE__*/_react.default.createElement(_react2.default, {
    ref: calendarRef,
    plugins: [_daygrid.default, _timegrid.default, _interaction.default],
    initialView: "dayGridMonth",
    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: ""
    },
    eventDisplay: "block",
    events: events,
    eventContent: renderEventContent,
    eventClick: handleEventClick
  }))));
}
var _default = exports.default = AdminBookingsPage;