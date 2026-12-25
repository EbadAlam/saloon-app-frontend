"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _Layout = _interopRequireDefault(require("../Layout/Layout"));
var _axiosClient = _interopRequireDefault(require("../../../axios-client"));
var _AuthContext = require("../../../contexts/AuthContext");
var _reactRouterDom = require("react-router-dom");
var _Loader = _interopRequireDefault(require("../../Loader/Loader"));
var _LocationPicker = _interopRequireDefault(require("../../LocationPicker/LocationPicker"));
var _routes = require("../../../routes");
var _SnackBarContext = require("../../../contexts/SnackBarContext");
var _cities = require("../../../Utils/cities");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const S = {
  page: {
    padding: "24px",
    background: "#f5f4f0",
    minHeight: "100vh"
  },
  header: {
    marginBottom: "24px"
  },
  title: {
    fontSize: "20px",
    fontWeight: 600,
    color: "#1a1a2e",
    margin: 0
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    border: "0.5px solid #e0dfd8",
    padding: "24px",
    maxWidth: "620px"
  },
  input: {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      background: "#fff",
      "& fieldset": {
        borderColor: "#e0dfd8"
      },
      "&:hover fieldset": {
        borderColor: "#1a1a2e"
      },
      "&.Mui-focused fieldset": {
        borderColor: "#1a1a2e"
      }
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#1a1a2e"
    }
  },
  locationLabel: {
    fontSize: "12px",
    color: "#888",
    fontWeight: 500,
    marginBottom: "8px",
    display: "block"
  },
  uploadBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 18px",
    borderRadius: "8px",
    background: "#fff",
    color: "#1a1a2e",
    border: "1px solid #1a1a2e",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500,
    textTransform: "none"
  },
  fileName: {
    fontSize: "12px",
    color: "#888",
    marginTop: "6px"
  },
  saveBtn: {
    marginTop: "24px",
    padding: "10px 26px",
    borderRadius: "8px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: 500,
    textTransform: "none",
    boxShadow: "none",
    "&:hover": {
      background: "#111120",
      boxShadow: "none"
    },
    "&.Mui-disabled": {
      background: "#c9c8c2",
      color: "#fff"
    }
  }
};
const STORE_TYPES = [{
  value: "physical_location",
  label: "Physical Store"
}, {
  value: "mobile_operator",
  label: "Mobile Operator"
}];
function AddStore() {
  const {
    user
  } = (0, _AuthContext.useAuth)();
  const navigate = (0, _reactRouterDom.useNavigate)();
  const [form, setForm] = (0, _react.useState)({
    title: "",
    address: "",
    city: "",
    about: "",
    type: "",
    store_type: "physical_location",
    lat: "",
    lng: "",
    whatsapp: ""
  });
  const [thumbnail, setThumbnail] = (0, _react.useState)(null);
  const [success, setSuccess] = (0, _react.useState)("");
  const [error, setError] = (0, _react.useState)("");
  const [loading, setLoading] = (0, _react.useState)(false);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const handleThumbnailChange = e => {
    if (e.target.files.length > 0) {
      setThumbnail(e.target.files[0]);
    }
  };
  const handleSubmit = async e => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setLoading(true);
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("address", form.address);
    formData.append("city", form.city);
    formData.append("about", form.about);
    formData.append("user_id", user.id);
    formData.append("lat", form.lat);
    formData.append("lng", form.lng);
    formData.append("type", form.type);
    formData.append("store_type", form.store_type);
    formData.append("whatsapp", form.whatsapp);
    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }
    try {
      const {
        data
      } = await _axiosClient.default.post("/addStores", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      navigate(_routes.ROUTES.adminStores, {
        state: {
          success: data.message || "Store created successfully."
        }
      });
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to create store.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };
  (0, _react.useEffect)(() => {
    if (success) {
      showSnackbar(success, "success");
    }
  }, [success]);
  (0, _react.useEffect)(() => {
    if (error) {
      showSnackbar(error, "error");
    }
  }, [error]);
  return /*#__PURE__*/_react.default.createElement(_Layout.default, null, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    style: S.page
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: S.header
  }, /*#__PURE__*/_react.default.createElement("h5", {
    style: S.title
  }, "Add Store")), /*#__PURE__*/_react.default.createElement("div", {
    style: S.card
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    component: "form",
    onSubmit: handleSubmit
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Title",
    name: "title",
    value: form.title,
    onChange: handleChange,
    margin: "normal",
    required: true,
    disabled: loading,
    sx: S.input
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "About",
    name: "about",
    value: form.about,
    onChange: handleChange,
    margin: "normal",
    multiline: true,
    rows: 4,
    disabled: loading,
    sx: S.input
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    select: true,
    label: "Store Type",
    name: "store_type",
    value: form.store_type,
    onChange: handleChange,
    margin: "normal",
    required: true,
    disabled: loading,
    sx: S.input
  }, STORE_TYPES.map(opt => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: opt.value,
    value: opt.value
  }, opt.label))), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Whatsapp (Optional)",
    name: "whatsapp",
    value: form.whatsapp,
    onChange: handleChange,
    helperText: "Include country code. Example: +923001234567",
    margin: "normal",
    disabled: loading,
    sx: S.input
  }), /*#__PURE__*/_react.default.createElement(_material.Autocomplete, {
    fullWidth: true,
    options: _cities.CITIES,
    value: form.city || null,
    onChange: (event, newValue) => {
      setForm(prev => ({
        ...prev,
        city: newValue || ""
      }));
    },
    disabled: loading,
    renderInput: params => /*#__PURE__*/_react.default.createElement(_material.TextField, _extends({}, params, {
      label: "City",
      name: "city",
      margin: "normal",
      required: true,
      placeholder: "Search city...",
      sx: S.input
    }))
  }), form.store_type === "physical_location" && /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      mt: 2,
      mb: 1
    }
  }, /*#__PURE__*/_react.default.createElement("span", {
    style: S.locationLabel
  }, "Location"), typeof window !== "undefined" ? /*#__PURE__*/_react.default.createElement(_LocationPicker.default, {
    initialPosition: {
      lat: form.lat || 24.8607,
      lng: form.lng || 67.0011
    },
    onChange: pos => {
      setForm(prev => ({
        ...prev,
        lat: pos.lat,
        lng: pos.lng,
        address: pos.address
      }));
    }
  }) : /*#__PURE__*/_react.default.createElement("div", null, "Loading...")), /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      mt: 2,
      width: "100%"
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "outlined",
    component: "label",
    sx: S.uploadBtn
  }, "Upload Thumbnail", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    accept: "image/*",
    hidden: true,
    onChange: handleThumbnailChange
  }))), thumbnail && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    sx: S.fileName
  }, "Selected: ", thumbnail.name), /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "contained",
    type: "submit",
    sx: S.saveBtn,
    disabled: loading
  }, "Save Store"))))));
}
var _default = exports.default = AddStore;