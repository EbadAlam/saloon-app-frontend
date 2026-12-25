"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _SnackBarContext = require("../../contexts/SnackBarContext");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function Signup() {
  const [form, setForm] = (0, _react.useState)({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'customer' // default role
  });
  const [profileImage, setProfileImage] = (0, _react.useState)(null);
  const [errors, setErrors] = (0, _react.useState)([]);
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  const [success, setSuccess] = (0, _react.useState)(null);
  const [loading, setLoading] = (0, _react.useState)(false);
  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const handleFileChange = e => {
    setProfileImage(e.target.files[0]);
  };
  const handleSignup = async e => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);
    setSuccess(null);
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      payload.append(key, value);
    });
    if (profileImage) {
      payload.append('profile_image', profileImage);
    }
    try {
      const {
        data
      } = await _axiosClient.default.post('/signup', payload);
      if (data.success === false) {
        setErrors([data.message || 'Signup failed.']);
        return;
      }
      setSuccess(data.message || 'Signup successful! Check your email.');
      setForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'customer'
      });
      setProfileImage(null);
    } catch (err) {
      if (err.response?.data?.errors) {
        const errorList = Object.values(err.response.data.errors).flat();
        setErrors(errorList);
      } else {
        setErrors([err.response?.data?.message || 'Signup failed.']);
      }
    } finally {
      setLoading(false);
    }
  };
  (0, _react.useEffect)(() => {
    if (success) {
      showSnackbar(success, "success");
    }
  }, [success]);
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    sx: {
      maxWidth: 400,
      margin: 'auto',
      mt: 5,
      p: 3,
      border: '1px solid #ddd',
      borderRadius: 2,
      boxShadow: 1,
      position: 'relative'
    }
  }, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h5",
    mb: 2
  }, "Signup"), errors.length > 0 && /*#__PURE__*/_react.default.createElement(_material.Alert, {
    severity: "error",
    sx: {
      mb: 2
    }
  }, /*#__PURE__*/_react.default.createElement("ul", {
    style: {
      margin: 0,
      paddingLeft: '1.2em'
    }
  }, errors.map((err, i) => /*#__PURE__*/_react.default.createElement("li", {
    key: i
  }, err)))), /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleSignup,
    encType: "multipart/form-data"
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    margin: "normal",
    label: "Name",
    name: "name",
    value: form.name,
    onChange: handleChange,
    required: true
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    margin: "normal",
    label: "Email",
    name: "email",
    type: "email",
    value: form.email,
    onChange: handleChange,
    required: true
  }), /*#__PURE__*/_react.default.createElement(_material.FormControl, {
    fullWidth: true,
    margin: "normal"
  }, /*#__PURE__*/_react.default.createElement(_material.InputLabel, {
    id: "role-label"
  }, "Login As"), /*#__PURE__*/_react.default.createElement(_material.Select, {
    labelId: "role-label",
    id: "role",
    value: form.role,
    label: "Login As",
    onChange: e => setForm(prev => ({
      ...prev,
      role: e.target.value
    })),
    disabled: loading
  }, /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "customer"
  }, "Customer"), /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: "owner"
  }, "Owner"))), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    margin: "normal",
    label: "Password",
    name: "password",
    type: "password",
    value: form.password,
    onChange: handleChange,
    required: true
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    margin: "normal",
    label: "Confirm Password",
    name: "password_confirmation",
    type: "password",
    value: form.password_confirmation,
    onChange: handleChange,
    required: true
  }), /*#__PURE__*/_react.default.createElement(_material.Button, {
    variant: "outlined",
    component: "label",
    fullWidth: true,
    sx: {
      mt: 2
    }
  }, "Upload Profile Image", /*#__PURE__*/_react.default.createElement("input", {
    type: "file",
    accept: "image/*",
    hidden: true,
    onChange: handleFileChange
  })), profileImage && /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "body2",
    sx: {
      mt: 1
    }
  }, "Selected: ", profileImage.name), /*#__PURE__*/_react.default.createElement(_material.Button, {
    fullWidth: true,
    variant: "contained",
    type: "submit",
    sx: {
      mt: 2
    },
    disabled: loading
  }, "Signup")));
}
var _default = exports.default = Signup;