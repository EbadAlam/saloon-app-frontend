"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _material = require("@mui/material");
var _react = _interopRequireWildcard(require("react"));
var _Person = _interopRequireDefault(require("@mui/icons-material/Person"));
var _Group = _interopRequireDefault(require("@mui/icons-material/Group"));
var _Room = _interopRequireDefault(require("@mui/icons-material/Room"));
var _DirectionsCarFilled = _interopRequireDefault(require("@mui/icons-material/DirectionsCarFilled"));
var _Videocam = _interopRequireDefault(require("@mui/icons-material/Videocam"));
var _SnackBarContext = require("../../contexts/SnackBarContext");
var _ArrowBack = _interopRequireDefault(require("@mui/icons-material/ArrowBack"));
var _LocationPicker = _interopRequireDefault(require("../../components/LocationPicker/LocationPicker"));
var _reactRouterDom = require("react-router-dom");
var _routes = require("../../routes");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _Done = _interopRequireDefault(require("@mui/icons-material/Done"));
require("./setup-store.scss");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const primaryButtonSx = {
  background: "var(--bt-plum)",
  borderRadius: "12px",
  padding: "12px 26px",
  fontWeight: 600,
  textTransform: "none",
  fontSize: "15px",
  boxShadow: "none",
  "&:hover": {
    background: "#3c2337",
    boxShadow: "none"
  },
  "&.Mui-disabled": {
    background: "var(--bt-plum-soft)",
    color: "var(--bt-ink-soft)"
  }
};
function SetupStore() {
  const location = (0, _reactRouterDom.useLocation)();
  const navigate = (0, _reactRouterDom.useNavigate)();
  const userId = location.state?.userId;
  (0, _react.useEffect)(() => {
    if (!userId) {
      //   navigate(ROUTES.loginSignup);
    }
  }, [userId, navigate]);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [step, setStep] = (0, _react.useState)(1);
  const [loading, setLoading] = (0, _react.useState)(false);
  const [showPopup, setShowPopup] = (0, _react.useState)(false);
  const [error, setError] = (0, _react.useState)("");
  const [form, setForm] = (0, _react.useState)({
    title: "",
    account_type: "",
    team_size: "",
    store_type: "",
    address: "",
    lat: "",
    lng: "",
    user_id: userId
  });
  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const validateStep = () => {
    switch (step) {
      case 1:
        return form.title.trim() !== "";
      case 2:
        return form.account_type.trim() !== "";
      case 3:
        return form.team_size.trim() !== "";
      case 4:
        return form.store_type.trim() !== "";
      case 5:
        return form.address.trim() !== "";
      default:
        return true;
    }
  };
  (0, _react.useEffect)(() => {
    if (error) {
      showSnackbar(error, "error");
    }
  }, [error]);
  const handleContinue = () => {
    setError("");
    if (step === 4 && form.store_type !== "physical_location" || step === 5) {
      handleFormSubmit();
    } else {
      if (!validateStep()) {
        setError("Please fill in all required fields before continuing.");
        return;
      }
      setError("");
      if (step === 2 && form.account_type === "independent") {
        setStep(4);
        return;
      }
      setStep(step + 1);
    }
  };
  const handleFormSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        title: form.title,
        address: form.address,
        lat: form.lat,
        lng: form.lng,
        user_id: form.user_id,
        account_type: form.account_type,
        store_type: form.store_type,
        team_size: form.team_size
      };
      const {
        data
      } = await _axiosClient.default.post("/addStores", payload);
      if (data.success) {
        setShowPopup(true);
      }
    } catch (error) {
      console.error("error adding store: ", error);
    } finally {
      setLoading(false);
    }
  };
  const baseSequence = form.account_type === "independent" ? [1, 2, 4] : [1, 2, 3, 4];
  const stepSequence = form.store_type === "physical_location" || form.store_type === "" ? [...baseSequence, 5] : baseSequence;
  const currentPosition = stepSequence.indexOf(step) + 1;
  const totalSteps = stepSequence.length;
  const isLastStep = currentPosition === totalSteps;
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup"
  }, showPopup && /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-success"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-success__card"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-success__icon"
  }, /*#__PURE__*/_react.default.createElement(_Done.default, null)), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2",
    className: "bt-setup-success__title"
  }, "Your business is set up"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body1",
    className: "bt-setup-success__subtitle"
  }, "You're ready to start taking bookings."), /*#__PURE__*/_react.default.createElement(_reactRouterDom.Link, {
    to: _routes.ROUTES.adminDashboard
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "contained",
    sx: primaryButtonSx
  }, "Done")))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup__shell"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup__topbar"
  }, /*#__PURE__*/_react.default.createElement("button", {
    className: "bt-setup__back",
    onClick: () => setStep(step > 1 ? form.account_type === "independent" && step === 4 ? step - 2 : step - 1 : step),
    "aria-label": "Go back"
  }, /*#__PURE__*/_react.default.createElement(_ArrowBack.default, {
    fontSize: "small"
  })), /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "contained",
    onClick: handleContinue,
    disabled: loading,
    sx: primaryButtonSx
  }, isLastStep ? "Finish" : "Continue", loading && /*#__PURE__*/_react.default.createElement(_material.CircularProgress, {
    size: "18px",
    sx: {
      ml: 1.2,
      color: "inherit"
    }
  }))), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup__progress"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup__progress-track"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup__progress-fill",
    style: {
      width: `${currentPosition / totalSteps * 100}%`
    }
  })), /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup__progress-label"
  }, "Step ", currentPosition, " of ", totalSteps)), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup__content"
  }, step === 1 ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-panel"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-panel__eyebrow"
  }, "Account Setup"), /*#__PURE__*/_react.default.createElement("h1", {
    className: "bt-setup-panel__title"
  }, "What's your ", /*#__PURE__*/_react.default.createElement("span", null, "business name?")), /*#__PURE__*/_react.default.createElement("p", {
    className: "bt-setup-panel__subtitle"
  }, "This is the brand name your clients will see"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-field"
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "business_name"
  }, "Business Name"), /*#__PURE__*/_react.default.createElement("input", {
    type: "text",
    id: "business_name",
    name: "title",
    value: form.title,
    onChange: handleChange,
    placeholder: "e.g. Willow & Rose Studio"
  }))) : step === 2 ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-panel"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-panel__eyebrow"
  }, "Account Setup"), /*#__PURE__*/_react.default.createElement("h1", {
    className: "bt-setup-panel__title"
  }, "Select ", /*#__PURE__*/_react.default.createElement("span", null, "account type")), /*#__PURE__*/_react.default.createElement("p", {
    className: "bt-setup-panel__subtitle"
  }, "This will help us set up your account correctly"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-options"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `bt-setup-option ${form.account_type === "independent" ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "account_type1"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__icon"
  }, /*#__PURE__*/_react.default.createElement(_Person.default, null)), /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__label"
  }, "I'm an independent")), /*#__PURE__*/_react.default.createElement("input", {
    type: "radio",
    id: "account_type1",
    name: "account_type",
    value: "independent",
    checked: form.account_type === "independent",
    onChange: handleChange
  })), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `bt-setup-option ${form.account_type === "team" ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "account_type2"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__icon"
  }, /*#__PURE__*/_react.default.createElement(_Group.default, null)), /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__label"
  }, "I have team")), /*#__PURE__*/_react.default.createElement("input", {
    type: "radio",
    id: "account_type2",
    name: "account_type",
    value: "team",
    checked: form.account_type === "team",
    onChange: handleChange
  })))) : step === 3 && form.account_type === "team" ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-panel"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-panel__eyebrow"
  }, "Account Setup"), /*#__PURE__*/_react.default.createElement("h1", {
    className: "bt-setup-panel__title"
  }, "What's your ", /*#__PURE__*/_react.default.createElement("span", null, "team size")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-options bt-setup-options--compact"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `bt-setup-option bt-setup-option--pill ${form.team_size === "2-5 people" ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "team_size1"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__label"
  }, "2-5 people")), /*#__PURE__*/_react.default.createElement("input", {
    type: "radio",
    id: "team_size1",
    name: "team_size",
    value: "2-5 people",
    checked: form.team_size === "2-5 people",
    onChange: handleChange
  })), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `bt-setup-option bt-setup-option--pill ${form.team_size === "6-10 people" ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "team_size2"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__label"
  }, "6-10 people")), /*#__PURE__*/_react.default.createElement("input", {
    type: "radio",
    id: "team_size2",
    name: "team_size",
    value: "6-10 people",
    checked: form.team_size === "6-10 people",
    onChange: handleChange
  })), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `bt-setup-option bt-setup-option--pill ${form.team_size === "11+ people" ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "team_size3"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__label"
  }, "11+ people")), /*#__PURE__*/_react.default.createElement("input", {
    type: "radio",
    id: "team_size3",
    name: "team_size",
    value: "11+ people",
    checked: form.team_size === "11+ people",
    onChange: handleChange
  })))) : step === 4 ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-panel"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-panel__eyebrow"
  }, "Account Setup"), /*#__PURE__*/_react.default.createElement("h1", {
    className: "bt-setup-panel__title"
  }, "Where do you ", /*#__PURE__*/_react.default.createElement("span", null, "provide your services?")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-options"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `bt-setup-option ${form.store_type === "physical_location" ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "store_type1"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__icon"
  }, /*#__PURE__*/_react.default.createElement(_Room.default, null)), /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__label"
  }, "Clients come to me at a physical location")), /*#__PURE__*/_react.default.createElement("input", {
    type: "radio",
    id: "store_type1",
    name: "store_type",
    value: "physical_location",
    checked: form.store_type === "physical_location",
    onChange: handleChange
  })), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: `bt-setup-option ${form.store_type === "mobile_operator" ? "active" : ""}`
  }, /*#__PURE__*/_react.default.createElement("label", {
    htmlFor: "store_type2"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__icon"
  }, /*#__PURE__*/_react.default.createElement(_DirectionsCarFilled.default, null)), /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-option__label"
  }, "I visit my client as a mobile operator")), /*#__PURE__*/_react.default.createElement("input", {
    type: "radio",
    id: "store_type2",
    name: "store_type",
    value: "mobile_operator",
    checked: form.store_type === "mobile_operator",
    onChange: handleChange
  })))) : step === 5 ? /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-panel bt-setup-panel--wide"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-setup-panel__eyebrow"
  }, "Account Setup"), /*#__PURE__*/_react.default.createElement("h1", {
    className: "bt-setup-panel__title"
  }, "Set your venue's ", /*#__PURE__*/_react.default.createElement("span", null, "physical location")), /*#__PURE__*/_react.default.createElement("p", {
    className: "bt-setup-panel__subtitle"
  }, "Add your primary business location so your clients can easily find you"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-setup-map"
  }, typeof window !== "undefined" ? /*#__PURE__*/_react.default.createElement(_LocationPicker.default, {
    initialPosition: {
      lat: form.lat ?? 48.8584,
      lng: form.lng ?? 2.2945
    },
    onChange: pos => {
      setForm(prev => ({
        ...prev,
        lat: pos.lat,
        lng: pos.lng,
        address: pos.address
      }));
    }
  }) : /*#__PURE__*/_react.default.createElement("div", null, "Loading..."))) : "")));
}
var _default = exports.default = SetupStore;