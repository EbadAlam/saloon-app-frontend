"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _material = require("@mui/material");
var _axiosClient = _interopRequireDefault(require("../../../../axios-client"));
var _routes = require("../../../../routes");
var _SnackBarContext = require("../../../../contexts/SnackBarContext");
require("./HeroSearch.scss");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CURRENT_LOCATION = "Current Location";
const TIME_OPTIONS = Array.from({
  length: 24
}, (_, i) => {
  const hour = i % 12 === 0 ? 12 : i % 12;
  const suffix = i < 12 ? "AM" : "PM";
  return `${hour}:00 ${suffix}`;
});
const TIME_PRESETS = [{
  label: "All Time",
  start: "",
  end: ""
}, {
  label: "Morning",
  start: "6:00 AM",
  end: "11:00 AM"
}, {
  label: "Afternoon",
  start: "11:00 AM",
  end: "5:00 PM"
}, {
  label: "Evening",
  start: "5:00 PM",
  end: "11:00 PM"
}];
const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
const WidePopper = props => /*#__PURE__*/_react.default.createElement(_material.Popper, _extends({}, props, {
  style: {
    width: "auto",
    minWidth: 240
  },
  placement: "bottom-start"
}));
function HeroSearch() {
  const [service, setService] = (0, _react.useState)("");
  const [location, setLocation] = (0, _react.useState)("");
  const [startTime, setStartTime] = (0, _react.useState)("");
  const [endTime, setEndTime] = (0, _react.useState)("");
  const [serviceOptions, setServiceOptions] = (0, _react.useState)([]);
  const [locating, setLocating] = (0, _react.useState)(false);
  const [timeAnchor, setTimeAnchor] = (0, _react.useState)(null);
  const [point, setPoint] = (0, _react.useState)(null);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const navigate = (0, _reactRouterDom.useNavigate)();
  const activePreset = TIME_PRESETS.find(preset => preset.start === startTime && preset.end === endTime);
  const customTime = startTime && endTime ? `${startTime} - ${endTime}`.replaceAll(":00 ", "") : "Any time";
  const timeLabel = startTime && activePreset ? activePreset.label : customTime;
  (0, _react.useEffect)(() => {
    const fetchCombinedCategories = async () => {
      try {
        const {
          data
        } = await _axiosClient.default.get("/getCombinedCategories");
        setServiceOptions(data.categories.map(capitalize));
      } catch (err) {
        console.error("Error fetching categories ", err);
      }
    };
    fetchCombinedCategories();
  }, []);
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      showSnackbar("Geolocation is not supported by your browser.", "warning");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(async ({
      coords
    }) => {
      setPoint(coords);
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`);
        const data = await res.json();
        setLocation(data.display_name || CURRENT_LOCATION);
      } catch (error) {
        console.error("Error during reverse geocoding:", error);
      } finally {
        setLocating(false);
      }
    }, err => {
      setLocating(false);
      showSnackbar("Failed to get your location. Please allow access.", "warning");
      console.error(err);
    });
  };
  const handleSubmit = event => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (service) params.append("service", service);
    if (location) params.append("location", location);
    if (startTime && endTime) {
      params.append("startTime", startTime);
      params.append("endTime", endTime);
    }
    if (point) {
      params.append("lat", point.latitude);
      params.append("lng", point.longitude);
    }
    navigate(`${_routes.ROUTES.searchPage}?${params.toString()}`);
  };
  return /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleSubmit,
    className: "hv2-glass-bar hv2-hero-10",
    "aria-label": "Search salons and services"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-hero-11"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-hero-12"
  }, /*#__PURE__*/_react.default.createElement("svg", {
    className: "hv2-hero-13",
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/_react.default.createElement("path", {
    d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-hero-14"
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "hero-service",
    className: "hv2-hero-15"
  }, "Service"), /*#__PURE__*/_react.default.createElement(_material.Autocomplete, {
    id: "hero-service",
    freeSolo: true,
    disableClearable: true,
    options: serviceOptions,
    inputValue: service,
    onInputChange: (e, value) => setService(value),
    PopperComponent: WidePopper,
    renderInput: params => /*#__PURE__*/_react.default.createElement(_material.TextField, _extends({}, params, {
      variant: "standard",
      placeholder: "Any service"
    }))
  }))), /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-hero-17"
  }, /*#__PURE__*/_react.default.createElement("svg", {
    className: "hv2-hero-13",
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/_react.default.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
  }), /*#__PURE__*/_react.default.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-hero-14"
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "hero-location",
    className: "hv2-hero-15"
  }, "Location"), /*#__PURE__*/_react.default.createElement(_material.Autocomplete, {
    id: "hero-location",
    freeSolo: true,
    disableClearable: true,
    options: [CURRENT_LOCATION],
    filterOptions: options => options,
    inputValue: location,
    onInputChange: (e, value, reason) => {
      if (reason === "reset" && value === CURRENT_LOCATION) return;
      if (reason === "input" || reason === "clear") setPoint(null);
      setLocation(value);
    },
    onChange: (e, value) => {
      if (value === CURRENT_LOCATION) handleUseCurrentLocation();
    },
    PopperComponent: WidePopper,
    renderInput: params => /*#__PURE__*/_react.default.createElement(_material.TextField, _extends({}, params, {
      variant: "standard",
      placeholder: "City or area"
    }))
  })), locating && /*#__PURE__*/_react.default.createElement(_material.CircularProgress, {
    size: 16
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-hero-19"
  }, /*#__PURE__*/_react.default.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "hv2-hero-13",
    "aria-hidden": "true"
  }, /*#__PURE__*/_react.default.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/_react.default.createElement("path", {
    d: "M12 6v6l4 2"
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-hero-14"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "hv2-hero-15"
  }, "Time"), /*#__PURE__*/_react.default.createElement("button", {
    type: "button",
    className: "hero-time-trigger",
    "aria-haspopup": "dialog",
    "aria-expanded": Boolean(timeAnchor),
    onClick: e => setTimeAnchor(e.currentTarget)
  }, timeLabel))), /*#__PURE__*/_react.default.createElement("div", {
    className: "hv2-hero-21"
  }, /*#__PURE__*/_react.default.createElement("button", {
    type: "submit",
    className: "hv2-btn-coral hv2-hero-22"
  }, /*#__PURE__*/_react.default.createElement("span", null, "Find"), /*#__PURE__*/_react.default.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/_react.default.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/_react.default.createElement("path", {
    d: "m21 21-4.3-4.3"
  }))))), /*#__PURE__*/_react.default.createElement(_material.Popover, {
    open: Boolean(timeAnchor),
    anchorEl: timeAnchor,
    onClose: () => setTimeAnchor(null),
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "left"
    },
    sx: {
      "& .MuiPopover-paper": {
        marginTop: "12px",
        borderRadius: "20px"
      }
    }
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "hero-time-panel"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "hero-time-presets"
  }, TIME_PRESETS.map(preset => /*#__PURE__*/_react.default.createElement("button", {
    key: preset.label,
    type: "button",
    className: preset.start === startTime && preset.end === endTime ? "is-selected" : "",
    onClick: () => {
      setStartTime(preset.start);
      setEndTime(preset.end);
    }
  }, preset.label))), /*#__PURE__*/_react.default.createElement("div", {
    className: "hero-time-range"
  }, /*#__PURE__*/_react.default.createElement("select", {
    "aria-label": "Start time",
    value: startTime,
    onChange: e => setStartTime(e.target.value)
  }, /*#__PURE__*/_react.default.createElement("option", {
    value: ""
  }, "Start Time"), TIME_OPTIONS.map(time => /*#__PURE__*/_react.default.createElement("option", {
    key: time,
    value: time
  }, time))), /*#__PURE__*/_react.default.createElement("select", {
    "aria-label": "End time",
    value: endTime,
    onChange: e => setEndTime(e.target.value)
  }, /*#__PURE__*/_react.default.createElement("option", {
    value: ""
  }, "End Time"), TIME_OPTIONS.map(time => /*#__PURE__*/_react.default.createElement("option", {
    key: time,
    value: time
  }, time)))))));
}
var _default = exports.default = HeroSearch;