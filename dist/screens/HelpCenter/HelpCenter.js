"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _SnackBarContext = require("../../contexts/SnackBarContext");
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _AuthContext = require("../../contexts/AuthContext");
var _LoginModal = _interopRequireDefault(require("../../components/LoginModal/LoginModal"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    background: "#fff",
    fontFamily: "'Fredoka', sans-serif",
    "& fieldset": {
      borderColor: "var(--soft-pink)"
    },
    "&:hover fieldset": {
      borderColor: "var(--primary-color)"
    },
    "&.Mui-focused fieldset": {
      borderColor: "var(--primary-color)"
    }
  },
  "& .MuiInputLabel-root": {
    fontFamily: "'Fredoka', sans-serif"
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "var(--primary-color)"
  }
};
const uploadButtonSx = {
  borderRadius: "10px",
  borderColor: "var(--soft-pink)",
  color: "var(--dark-text)",
  fontFamily: "'Fredoka', sans-serif",
  textTransform: "none",
  fontWeight: 500,
  "&:hover": {
    borderColor: "var(--primary-color)",
    background: "rgba(212, 163, 115, 0.08)"
  }
};
const submitButtonSx = {
  borderRadius: "12px",
  padding: "12px",
  fontFamily: "'Fredoka', sans-serif",
  fontWeight: 600,
  fontSize: "16px",
  textTransform: "none",
  boxShadow: "none",
  background: "linear-gradient(150deg, var(--primary-color), var(--secondary-color))",
  "&:hover": {
    background: "linear-gradient(250deg, var(--primary-color), var(--secondary-color))",
    boxShadow: "none"
  },
  "&.Mui-disabled": {
    background: "var(--soft-pink)",
    color: "#fff",
    opacity: 0.7
  }
};
function HelpCenter() {
  const {
    user,
    login
  } = (0, _AuthContext.useAuth)();
  const [loading, setLoading] = (0, _react.useState)(false);
  const [topic, setTopic] = (0, _react.useState)("");
  const [description, setDescription] = (0, _react.useState)("");
  const [files, setFiles] = (0, _react.useState)([]);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [loginLoading, setLoginLoading] = (0, _react.useState)(false);
  const [alertMessage, setAlertMessage] = (0, _react.useState)("");
  const [showLoginForm, setShowLoginForm] = (0, _react.useState)(false);
  const handleFileChange = e => {
    setFiles(e.target.files);
  };
  const [loginMessage, setLoginMessage] = (0, _react.useState)("");
  const [email, setEmail] = (0, _react.useState)("random@gmail.com");
  const [password, setPassword] = (0, _react.useState)("random123");
  const handleLoginSubmit = async e => {
    if (e?.preventDefault) e.preventDefault();
    setLoginLoading(true);
    try {
      const payload = {
        email: email,
        password: password
      };
      const {
        data
      } = await _axiosClient.default.post("/login", payload);
      if (data.success) {
        login(data.user, data.token);
        setShowLoginForm(false);
      } else {
        setLoginMessage(data.message);
      }
    } catch (err) {
      console.error("Error login ", err);
    } finally {
      setLoginLoading(false);
    }
  };
  (0, _react.useEffect)(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, "error");
    }
  }, [alertMessage]);
  const handleSubmit = async e => {
    e.preventDefault();
    if (!user) {
      setShowLoginForm(true);
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("topic", topic);
      formData.append("user_id", user.id);
      formData.append("description", description);
      for (let i = 0; i < files.length; i++) {
        formData.append("attachments[]", files[i]);
      }
      const {
        data
      } = await _axiosClient.default.post("/submitInquery", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      if (data.success) {
        showSnackbar(data.message, "success");
        setTopic("");
        setDescription("");
        setFiles([]);
      }
      console.log("Response:", data);
    } catch (err) {
      console.error("Error:", err);
      showSnackbar("An error occured, please try again later.", "error");
    } finally {
      setLoading(false);
    }
  };
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "help_center",
    sx: {
      background: "var(--background-color)",
      minHeight: "100vh"
    }
  }, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement(_material.Box, null, /*#__PURE__*/_react.default.createElement(_LoginModal.default, {
    open: showLoginForm,
    onClose: () => setShowLoginForm(false),
    email: email,
    password: password,
    setEmail: setEmail,
    setPassword: setPassword,
    onSubmit: handleLoginSubmit,
    loading: loginLoading,
    loginMessage: loginMessage,
    message: "Login or sign up to submit your inquiry"
  })), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "container"
  }, /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bread_crumbs",
    sx: {
      mb: 2
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Breadcrumbs, {
    separator: "\u203A",
    "aria-label": "breadcrumb"
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    key: "1",
    sx: {
      fontFamily: "'Fredoka', sans-serif",
      fontSize: "14px",
      color: "var(--muted-text)"
    }
  }, "Help Center"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    key: "2",
    sx: {
      fontFamily: "'Fredoka', sans-serif",
      fontSize: "14px",
      color: "var(--muted-text)"
    }
  }, "Contact Us"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    key: "3",
    sx: {
      fontFamily: "'Fredoka', sans-serif",
      fontSize: "14px",
      color: "var(--dark-text)",
      fontWeight: 600
    }
  }, "Email Us"))), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h2",
    sx: {
      mb: 3,
      fontFamily: "'Playfair Display', serif",
      color: "var(--dark-text)",
      fontSize: {
        xs: "32px",
        md: "42px"
      }
    }
  }, "Email Us"), /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "email_form",
    sx: {
      maxWidth: "600px",
      background: "#fff",
      borderRadius: "20px",
      border: "1px solid var(--soft-pink)",
      boxShadow: "2px 2px 10px #EDEDED",
      padding: {
        xs: "20px",
        md: "32px"
      }
    }
  }, /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/_react.default.createElement(_material.FormControl, {
    fullWidth: true,
    sx: {
      ...fieldSx,
      mb: 2
    }
  }, /*#__PURE__*/_react.default.createElement(_material.InputLabel, {
    id: "help-topic-label"
  }, "Select a Help Topic"), /*#__PURE__*/_react.default.createElement(_material.Select, {
    labelId: "help-topic-label",
    value: topic,
    label: "Select a Help Topic",
    onChange: e => setTopic(e.target.value),
    sx: {
      borderRadius: "10px",
      fontFamily: "'Fredoka', sans-serif",
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: "var(--soft-pink)"
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "var(--primary-color)"
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "var(--primary-color)"
      }
    }
  }, /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "account"
  }, "Account Issues"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "booking"
  }, "Booking Help"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "payment"
  }, "Payment Problems"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "technical"
  }, "Technical Support"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "other"
  }, "Other"))), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    multiline: true,
    rows: 4,
    label: "Describe your issue",
    value: description,
    onChange: e => setDescription(e.target.value),
    sx: {
      ...fieldSx,
      mb: 2
    }
  }), /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "outlined",
    component: "label",
    sx: {
      ...uploadButtonSx,
      mb: 2
    }
  }, "Attach Files", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    multiple: true,
    hidden: true,
    onChange: handleFileChange
  })), files.length > 0 && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    sx: {
      mb: 2,
      fontFamily: "'Fredoka', sans-serif",
      color: "var(--muted-text)"
    }
  }, files.length, " file(s) selected"), /*#__PURE__*/_react.default.createElement(_material.Button, {
    type: "submit",
    variant: "contained",
    fullWidth: true,
    sx: submitButtonSx,
    disabled: !topic || !description
  }, "Submit")))));
}
var _default = exports.default = HelpCenter;