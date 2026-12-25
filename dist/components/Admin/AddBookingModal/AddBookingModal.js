"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function AddBookingModal({
  open,
  onClose,
  storeId,
  workers = [],
  defaultDate,
  defaultTime,
  onCreated
}) {
  const [loading, setLoading] = (0, _react.useState)(false);
  const [fetching, setFetching] = (0, _react.useState)(true);
  const [services, setServices] = (0, _react.useState)([]);
  const [bundles, setBundles] = (0, _react.useState)([]);
  const [bookingType, setBookingType] = (0, _react.useState)("service");
  const [selectedServices, setSelectedServices] = (0, _react.useState)([]);
  const [selectedBundle, setSelectedBundle] = (0, _react.useState)(null);
  const [bundleWorkerId, setBundleWorkerId] = (0, _react.useState)("");
  const [date, setDate] = (0, _react.useState)(defaultDate || "");
  const [time, setTime] = (0, _react.useState)("");
  const [customerType, setCustomerType] = (0, _react.useState)("guest");
  const [userId, setUserId] = (0, _react.useState)("");
  const [guestName, setGuestName] = (0, _react.useState)("");
  const [guestPhone, setGuestPhone] = (0, _react.useState)("");
  const [error, setError] = (0, _react.useState)("");
  (0, _react.useEffect)(() => {
    if (!open || !storeId) return;
    setFetching(true);
    Promise.all([_axiosClient.default.get(`/getServices/${storeId}`), _axiosClient.default.get(`/getBundles/${storeId}`)]).then(([servicesRes, bundlesRes]) => {
      setServices((servicesRes.data.services || []).filter(s => s.status === "active" && s.is_active_by_admin == 1));
      setBundles((bundlesRes.data.bundles || []).filter(b => b.status === "active" && b.is_active_by_admin == 1));
    }).catch(err => console.error("Failed to load services/bundles:", err)).finally(() => setFetching(false));
  }, [open, storeId]);
  (0, _react.useEffect)(() => {
    if (open) {
      setDate(defaultDate || "");
      setTime(defaultTime || "");
    }
  }, [open, defaultDate, defaultTime]);
  const toggleService = service => {
    setSelectedServices(prev => {
      const exists = prev.find(s => s.id === service.id);
      if (exists) return prev.filter(s => s.id !== service.id);
      return [...prev, {
        ...service,
        worker_id: ""
      }];
    });
  };
  const to12h = t => {
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
  };
  const setServiceWorker = (serviceId, workerId) => {
    setSelectedServices(prev => prev.map(s => s.id === serviceId ? {
      ...s,
      worker_id: workerId
    } : s));
  };
  const resetForm = () => {
    setBookingType("service");
    setSelectedServices([]);
    setSelectedBundle(null);
    setBundleWorkerId("");
    setDate(defaultDate || "");
    setTime("");
    setCustomerType("guest");
    setUserId("");
    setGuestName("");
    setGuestPhone("");
    setError("");
  };
  const handleClose = () => {
    resetForm();
    onClose();
  };
  const handleSubmit = async () => {
    setError("");
    if (!date || !time) {
      setError("Date and time are required.");
      return;
    }
    if (bookingType === "service" && selectedServices.length === 0) {
      setError("Select at least one service.");
      return;
    }
    if (bookingType === "bundle" && !selectedBundle) {
      setError("Select a bundle.");
      return;
    }
    if (customerType === "guest" && (!guestName || !guestPhone)) {
      setError("Guest name and phone are required.");
      return;
    }
    if (customerType === "user" && !userId) {
      setError("Select a user.");
      return;
    }
    if (bookingType === "service" && selectedServices.some(s => !s.worker_id)) {
      setError("Select a worker for each service.");
      return;
    }
    if (bookingType === "bundle" && !bundleWorkerId) {
      setError("Select a worker for the bundle.");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        store_id: storeId,
        date,
        time: to12h(time),
        ...(customerType === "user" ? {
          user_id: userId
        } : {
          guest_name: guestName,
          guest_phone: guestPhone
        })
      };
      if (bookingType === "bundle") {
        payload.bundle_id = selectedBundle.id;
        payload.services = selectedBundle.services.map(s => ({
          ...s,
          worker_id: bundleWorkerId
        }));
      } else {
        payload.services = selectedServices;
      }
      const {
        data
      } = await _axiosClient.default.post("/admin/addBooking", payload);
      onCreated?.(data);
      handleClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create booking.");
    } finally {
      setLoading(false);
    }
  };
  return /*#__PURE__*/_react.default.createElement(_material.Dialog, {
    open: open,
    onClose: handleClose,
    fullWidth: true,
    maxWidth: "sm"
  }, /*#__PURE__*/_react.default.createElement(_material.DialogTitle, null, "Add Booking"), /*#__PURE__*/_react.default.createElement(_material.DialogContent, {
    dividers: true
  }, fetching ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    justifyContent: "center",
    py: 4
  }, /*#__PURE__*/_react.default.createElement(_material.CircularProgress, {
    size: 24
  })) : /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_material.RadioGroup, {
    row: true,
    value: bookingType,
    onChange: e => setBookingType(e.target.value),
    sx: {
      mb: 2
    }
  }, /*#__PURE__*/_react.default.createElement(_material.FormControlLabel, {
    value: "service",
    control: /*#__PURE__*/_react.default.createElement(_material.Radio, null),
    label: "Service(s)"
  }), /*#__PURE__*/_react.default.createElement(_material.FormControlLabel, {
    value: "bundle",
    control: /*#__PURE__*/_react.default.createElement(_material.Radio, null),
    label: "Bundle"
  })), bookingType === "service" ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      mb: 2
    }
  }, services.map(service => {
    const selected = selectedServices.find(s => s.id === service.id);
    return /*#__PURE__*/_react.default.createElement(_material.Box, {
      key: service.id,
      sx: {
        mb: 1
      }
    }, /*#__PURE__*/_react.default.createElement(_material.FormControlLabel, {
      control: /*#__PURE__*/_react.default.createElement(_material.Checkbox, {
        checked: !!selected,
        onChange: () => toggleService(service)
      }),
      label: `${service.title} (${service.eta})`
    }), selected && /*#__PURE__*/_react.default.createElement(_material.TextField, {
      select: true,
      size: "small",
      label: "Worker",
      value: selected.worker_id,
      onChange: e => setServiceWorker(service.id, e.target.value),
      sx: {
        ml: 4,
        minWidth: 200
      }
    }, workers.map(w => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
      key: w.user?.id,
      value: w.user?.id
    }, w.user?.username))));
  }), services.length === 0 && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    color: "text.secondary",
    fontSize: 13
  }, "No services found for this store.")) : /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      mb: 2
    }
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    select: true,
    fullWidth: true,
    label: "Bundle",
    value: selectedBundle?.id || "",
    onChange: e => setSelectedBundle(bundles.find(b => b.id === e.target.value)),
    margin: "normal"
  }, bundles.map(b => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: b.id,
    value: b.id
  }, b.title))), selectedBundle && /*#__PURE__*/_react.default.createElement(_material.TextField, {
    select: true,
    fullWidth: true,
    label: "Worker",
    value: bundleWorkerId,
    onChange: e => setBundleWorkerId(e.target.value),
    margin: "normal"
  }, workers.map(w => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: w.user?.id,
    value: w.user?.id
  }, w.user?.username)))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    gap: 2
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Date",
    type: "date",
    value: date,
    onChange: e => setDate(e.target.value),
    InputLabelProps: {
      shrink: true
    },
    fullWidth: true,
    margin: "normal"
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Time",
    type: "time",
    value: time,
    onChange: e => setTime(e.target.value),
    InputLabelProps: {
      shrink: true
    },
    fullWidth: true,
    margin: "normal"
  })), /*#__PURE__*/_react.default.createElement(_material.RadioGroup, {
    row: true,
    value: customerType,
    onChange: e => setCustomerType(e.target.value),
    sx: {
      mt: 2
    }
  }, /*#__PURE__*/_react.default.createElement(_material.FormControlLabel, {
    value: "guest",
    control: /*#__PURE__*/_react.default.createElement(_material.Radio, null),
    label: "Walk-in (guest)"
  }), /*#__PURE__*/_react.default.createElement(_material.FormControlLabel, {
    value: "user",
    control: /*#__PURE__*/_react.default.createElement(_material.Radio, null),
    label: "Registered user"
  })), customerType === "guest" ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    display: "flex",
    gap: 2
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Guest Name",
    value: guestName,
    onChange: e => setGuestName(e.target.value),
    fullWidth: true,
    margin: "normal"
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Guest Phone",
    value: guestPhone,
    onChange: e => setGuestPhone(e.target.value),
    fullWidth: true,
    margin: "normal"
  })) : /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "User ID",
    value: userId,
    onChange: e => setUserId(e.target.value),
    fullWidth: true,
    margin: "normal",
    helperText: "Swap this for a user search/autocomplete once a user-search endpoint exists."
  }), error && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    color: "error",
    fontSize: 13,
    sx: {
      mt: 1
    }
  }, error))), /*#__PURE__*/_react.default.createElement(_material.DialogActions, null, /*#__PURE__*/_react.default.createElement(_material.Button, {
    onClick: handleClose,
    disabled: loading
  }, "Cancel"), /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "contained",
    onClick: handleSubmit,
    disabled: loading || fetching
  }, loading ? /*#__PURE__*/_react.default.createElement(_material.CircularProgress, {
    size: 18
  }) : "Create Booking (Confirmed)")));
}
var _default = exports.default = AddBookingModal;