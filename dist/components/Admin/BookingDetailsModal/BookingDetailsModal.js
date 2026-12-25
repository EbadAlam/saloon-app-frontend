"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = BookingDetailsModal;
var _react = _interopRequireDefault(require("react"));
var _material = require("@mui/material");
var _Close = _interopRequireDefault(require("@mui/icons-material/Close"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "70%",
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: "12px",
  p: 4,
  maxHeight: "93vh",
  overflowY: "auto"
};
const selectSx = {
  borderRadius: "8px",
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#e0dfd8"
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#1a1a2e"
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#1a1a2e"
  }
};
const InfoBox = ({
  label,
  value
}) => /*#__PURE__*/_react.default.createElement(_material.Box, {
  sx: {
    mb: 2
  }
}, /*#__PURE__*/_react.default.createElement(_material.Typography, {
  variant: "body2",
  sx: {
    color: "#888"
  }
}, label), /*#__PURE__*/_react.default.createElement(_material.Typography, {
  variant: "subtitle1",
  sx: {
    fontWeight: 500,
    color: "#1a1a2e",
    bgcolor: "#f9f9f9",
    border: "0.5px solid #e0dfd8",
    p: 1.2,
    borderRadius: "8px"
  }
}, value ?? "-"));
function BookingDetailsModal({
  open,
  onClose,
  booking,
  handleStatusChangeStatus
}) {
  if (!booking) return null;
  const isBundleBooking = !!booking.bundle;
  return /*#__PURE__*/_react.default.createElement(_material.Modal, {
    open: open,
    onClose: onClose
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: style,
    className: "booking_detail_modal"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 2
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h6",
    fontWeight: "600",
    sx: {
      color: "#1a1a2e"
    }
  }, "Booking Details ", booking.worker?.username ? `— ${booking.worker?.username}` : ""), /*#__PURE__*/_react.default.createElement(_material.IconButton, {
    onClick: onClose,
    sx: {
      color: "#1a1a2e"
    }
  }, /*#__PURE__*/_react.default.createElement(_Close.default, null))), /*#__PURE__*/_react.default.createElement(_material.Divider, {
    sx: {
      mb: 3,
      borderColor: "#f0efe8"
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    alignItems: "center",
    gap: 1,
    mb: 1
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "subtitle2",
    fontWeight: "600",
    sx: {
      color: "#1a1a2e"
    }
  }, isBundleBooking ? "Bundle Information" : "Service Information"), isBundleBooking && /*#__PURE__*/_react.default.createElement(_material.Chip, {
    label: "Bundle",
    size: "small",
    sx: {
      height: "20px",
      fontSize: "10px",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.03em",
      bgcolor: "#1a1a2e",
      color: "#fff"
    }
  })), isBundleBooking ? /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.Grid, {
    container: true,
    spacing: 2,
    className: "details_box"
  }, /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Bundle Name",
    value: booking.bundle?.title
  })), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Bundle Price",
    value: `${booking.bundle?.currency ?? ""} ${booking.bundle?.price ?? "-"}`
  })), booking.bundle?.original_price > booking.bundle?.price && /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Original Price (before bundle discount)",
    value: `${booking.bundle?.currency ?? ""} ${booking.bundle?.original_price}`
  }))), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    sx: {
      color: "#888",
      mt: 2,
      mb: 1
    }
  }, "Services included in this bundle"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      bgcolor: "#f9f9f9",
      border: "0.5px solid #e0dfd8",
      borderRadius: "8px",
      p: 1.5
    }
  }, booking.bundle?.services?.length > 0 ? booking.bundle.services.map(s => /*#__PURE__*/_react.default.createElement(_material.Box, {
    key: s.id,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    sx: {
      py: 1,
      borderBottom: "0.5px solid #e5e3dc",
      "&:last-of-type": {
        borderBottom: "none"
      }
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    sx: {
      fontWeight: 500,
      color: "#1a1a2e"
    }
  }, s.title), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    sx: {
      color: "#888"
    }
  }, s.eta ? `${s.eta} • ` : "", s.currency, " ", s.price))) : /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    sx: {
      color: "#888"
    }
  }, "No services found for this bundle."))) : /*#__PURE__*/_react.default.createElement(_material.Grid, {
    container: true,
    spacing: 2,
    className: "details_box"
  }, /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Service Name",
    value: booking.service?.title
  })), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Service Price",
    value: `${booking.service?.currency} ${booking.service?.price}`
  })), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Estimated Time",
    value: booking.service?.eta
  })), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Gender",
    value: booking.service?.gender ?? "-"
  }))), /*#__PURE__*/_react.default.createElement(_material.Divider, {
    sx: {
      my: 3,
      borderColor: "#f0efe8"
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "subtitle2",
    fontWeight: "600",
    sx: {
      color: "#1a1a2e"
    },
    gutterBottom: true
  }, "Customer Information"), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    container: true,
    spacing: 2,
    className: "details_box"
  }, /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "User",
    value: booking.user?.username || booking.guest_name || "Guest"
  })), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Date",
    value: new Date(booking.booking_date).toLocaleDateString("en-GB")
  }))), /*#__PURE__*/_react.default.createElement(_material.Divider, {
    sx: {
      my: 3,
      borderColor: "#f0efe8"
    }
  }), !isBundleBooking && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "subtitle2",
    fontWeight: "600",
    sx: {
      color: "#1a1a2e"
    },
    gutterBottom: true
  }, "Worker Information"), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    container: true,
    spacing: 2,
    className: "details_box"
  }, /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Worker",
    value: booking.worker?.username
  })), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Role",
    value: booking.worker?.user_info?.designation
  })), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Email",
    value: booking.worker?.email
  }))), /*#__PURE__*/_react.default.createElement(_material.Divider, {
    sx: {
      my: 3,
      borderColor: "#f0efe8"
    }
  })), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "subtitle2",
    fontWeight: "600",
    sx: {
      color: "#1a1a2e"
    },
    gutterBottom: true
  }, "Schedule"), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    container: true,
    spacing: 2,
    className: "details_box"
  }, /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "Start Time",
    value: new Date(`1970-01-01T${booking.booking_time}`).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    })
  })), /*#__PURE__*/_react.default.createElement(_material.Grid, {
    item: true,
    xs: 12,
    md: 6
  }, /*#__PURE__*/_react.default.createElement(InfoBox, {
    label: "End Time",
    value: new Date(`1970-01-01T${booking.booking_time_end}`).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    })
  }))), /*#__PURE__*/_react.default.createElement(_material.Divider, {
    sx: {
      my: 3,
      borderColor: "#f0efe8"
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "subtitle2",
    fontWeight: "600",
    sx: {
      color: "#1a1a2e"
    },
    gutterBottom: true
  }, "Update Status"), /*#__PURE__*/_react.default.createElement(_material.FormControl, {
    fullWidth: true
  }, /*#__PURE__*/_react.default.createElement(_material.Select, {
    defaultValue: booking.status,
    onChange: e => handleStatusChangeStatus(booking.id, e.target.value),
    sx: selectSx
  }, ["pending", "confirmed", "no show", "cancelled", "completed"].map(status => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: status,
    value: status
  }, status.charAt(0).toUpperCase() + status.slice(1)))))));
}