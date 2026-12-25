"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _UserSidebar = _interopRequireDefault(require("../../components/UserSidebar/UserSidebar"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _AuthContext = require("../../contexts/AuthContext");
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _SnackBarContext = require("../../contexts/SnackBarContext");
var _StarRating = _interopRequireDefault(require("../../components/StarRating/StarRating"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function AppointmentsPage() {
  const location = (0, _reactRouterDom.useLocation)();
  const {
    user
  } = (0, _AuthContext.useAuth)();
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [loading, setLoading] = (0, _react.useState)(true);
  const [upBookings, setUpBookings] = (0, _react.useState)([]);
  const [pastBookings, setPastBookings] = (0, _react.useState)([]);
  const [store, setStore] = (0, _react.useState)({});
  const [successMessage, setSuccessMessage] = (0, _react.useState)(location.state?.successMessage || "");
  (0, _react.useEffect)(() => {
    if (successMessage) {
      showSnackbar(successMessage, "success");
    }
  }, [successMessage]);
  (0, _react.useEffect)(() => {
    const fetchUserBookings = async () => {
      try {
        const {
          data
        } = await _axiosClient.default.get(`/getUserBookings/${user.id}`);
        setUpBookings(data.upcomingBookings);
        setPastBookings(data.pastBookings);
        setStore(data.upcomingBookings.length > 0 ? data.upcomingBookings[0] : data.pastBookings.length > 0 ? data.pastBookings[0] : '');
      } catch (error) {
        console.error('Error fetching user fav stores ', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserBookings();
  }, [user.id]);
  function formatBookingDate(date, time) {
    const dateTime = new Date(`${date}T${time}`);
    return new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).format(dateTime);
  }
  const calculateAverageRating = (reviews = []) => {
    const total = reviews.reduce((sum, r) => sum + parseFloat(r.rating || 0), 0);
    return reviews.length > 0 ? (total / reviews.length).toFixed(1) : 'N/A';
  };
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "profile"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex"
  }, /*#__PURE__*/_react.default.createElement(_UserSidebar.default, null), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "content"
  }, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2"
  }, "Appointments"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      display: 'flex',
      alignItems: 'start',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bookings"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "upcomming_bookings",
    sx: {
      marginTop: '40px'
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: {
      fontSize: '26px',
      fontFamily: 'Barlow'
    }
  }, "Upcomming", upBookings && upBookings.length > 0 && /*#__PURE__*/_react.default.createElement(_material.Badge, {
    sx: {
      marginLeft: '20px',
      '& .MuiBadge-badge': {
        backgroundColor: '#333333',
        color: '#fff'
      }
    },
    badgeContent: upBookings.length,
    color: "success"
  })), upBookings && upBookings.length > 0 ? upBookings.map(singleBooking => {
    const avgRating = calculateAverageRating(singleBooking.store?.reviews);
    return /*#__PURE__*/_react.default.createElement(_material.Box, {
      key: singleBooking.id,
      className: `bookingMain ${store.id == singleBooking.id ? 'active' : ''}`,
      onClick: () => {
        setStore(singleBooking);
      }
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "booking"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "img"
    }, /*#__PURE__*/_react.default.createElement("img", {
      src: `${process.env.REACT_APP_IMG_URL}/${singleBooking.store?.thumbnail}`,
      alt: ""
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: "overlay"
    }), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "store_title"
    }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      to: _routes.ROUTES.getStoreFrontPage(singleBooking.store?.slug)
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '32px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.store?.title))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "rating"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: '14px',
        fontFamily: 'Barlow',
        fontWeight: '600'
      }
    }, avgRating), /*#__PURE__*/_react.default.createElement(_StarRating.default, {
      size: "small",
      rating: avgRating
    }), /*#__PURE__*/_react.default.createElement("span", {
      style: {
        color: '#D8A7B1',
        fontSize: '16px'
      }
    }, "(", singleBooking.store?.reviews?.length, ")")), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "store_address"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: '14px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.store?.address))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "worker_info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "store_title"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.worker?.username), /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: '16px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.worker?.user_info?.designation)))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "booking_info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "service_info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Box, {
      display: "flex",
      gap: "10px"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.service?.title), /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: "14px",
        fontWeight: "600",
        textTransform: "capitalize",
        color: singleBooking.status === "pending" ? "orange" : singleBooking.status === "cancelled" ? "red" : singleBooking.status === "completed" ? "green" : "inherit"
      }
    }, singleBooking.status)), /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.service?.eta, " with ", singleBooking.worker?.username ? singleBooking.worker?.username : 'any professional')), /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.service?.currency, " ", singleBooking.service?.price))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "time_info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, new Date(`1970-01-01T${singleBooking.booking_time}`).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit'
    }), " - ", new Date(`1970-01-01T${singleBooking.booking_time_end}`).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit'
    }))), /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.booking_date.split("-").reverse().join("/"))))));
  }) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "noBookings"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: {
      fontSize: '22px',
      fontFamily: 'Barlow'
    }
  }, "No upcoming appointments"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    sx: {
      fontSize: '20px',
      fontFamily: 'Barlow'
    }
  }, "Your upcoming appointments will appear here when you book"), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.searchPage
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    className: "search_btn",
    variant: "contained"
  }, "Search salons")))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "past_bookings",
    sx: {
      marginTop: '20px'
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: {
      fontSize: '26px',
      fontFamily: 'Barlow'
    }
  }, "Past", pastBookings && pastBookings.length > 0 && /*#__PURE__*/_react.default.createElement(_material.Badge, {
    sx: {
      marginLeft: '20px',
      '& .MuiBadge-badge': {
        backgroundColor: '#333333',
        color: '#fff'
      }
    },
    badgeContent: pastBookings.length,
    color: "success"
  })), pastBookings && pastBookings.length > 0 ? pastBookings.map(singleBooking => {
    const avgRating = calculateAverageRating(singleBooking.store?.reviews);
    return /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: `bookingMain ${store.id == singleBooking.id ? 'active' : ''}`,
      onClick: () => {
        setStore(singleBooking);
      }
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "booking"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "img"
    }, /*#__PURE__*/_react.default.createElement("img", {
      src: `${process.env.REACT_APP_IMG_URL}/${singleBooking.store?.thumbnail}`,
      alt: ""
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: "overlay"
    }), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "store_title"
    }, /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
      to: _routes.ROUTES.getStoreFrontPage(singleBooking.store?.slug)
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '32px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.store?.title))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "rating"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: '14px',
        fontFamily: 'Barlow',
        fontWeight: '600'
      }
    }, avgRating), /*#__PURE__*/_react.default.createElement(_StarRating.default, {
      size: "small",
      rating: avgRating
    }), /*#__PURE__*/_react.default.createElement("span", {
      style: {
        color: '#D8A7B1',
        fontSize: '16px'
      }
    }, "(", singleBooking.store?.reviews?.length, ")")), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "store_address"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: '14px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.store?.address))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "worker_info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "store_title"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.worker?.username), /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: '16px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.worker?.user_info?.designation)))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "booking_info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "service_info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Box, {
      display: "flex",
      gap: "10px"
    }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.service?.title), /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: "14px",
        fontWeight: "600",
        textTransform: "capitalize",
        color: singleBooking.status === "pending" ? "orange" : singleBooking.status === "cancelled" ? "red" : singleBooking.status === "completed" ? "green" : "inherit"
      }
    }, singleBooking.status)), /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "body1",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.service?.eta, " with ", singleBooking.worker?.username ? singleBooking.worker?.username : 'any professional')), /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, singleBooking.service?.currency, " ", singleBooking.service?.price))), /*#__PURE__*/_react.default.createElement(_material.Box, {
      className: "time_info"
    }, /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, new Date(`1970-01-01T${singleBooking.booking_time}`).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit'
    }), " - ", new Date(`1970-01-01T${singleBooking.booking_time_end}`).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit'
    }))), /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
      variant: "h3",
      sx: {
        fontSize: '18px',
        fontFamily: 'Barlow'
      }
    }, new Date(singleBooking.booking_date).toLocaleDateString("en-GB"))))));
  }) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "noBookings"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h3",
    sx: {
      fontSize: '22px',
      fontFamily: 'Barlow'
    }
  }, "No appointments")))))))));
}
var _default = exports.default = AppointmentsPage;