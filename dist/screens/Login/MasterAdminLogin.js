"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _Loader = _interopRequireDefault(require("../../components/Loader/Loader"));
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
var _AuthContext = require("../../contexts/AuthContext");
var _RoleRedirector = _interopRequireDefault(require("../../components/RoleRedirector/RoleRedirector"));
require("./master-admin.scss");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const fieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    background: 'rgba(255,255,255,0.03)',
    color: '#EDEBE8',
    '& fieldset': {
      borderColor: 'rgba(255,255,255,0.14)'
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255,255,255,0.28)'
    },
    '&.Mui-focused fieldset': {
      borderColor: '#9C8CFF'
    }
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255,255,255,0.5)'
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#9C8CFF'
  },
  '& .MuiOutlinedInput-input': {
    color: '#EDEBE8'
  }
};
const buttonSx = {
  mt: 3,
  background: '#9C8CFF',
  borderRadius: '8px',
  padding: '12px',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '14px',
  boxShadow: 'none',
  '&:hover': {
    background: '#8676ea',
    boxShadow: 'none'
  }
};
function MasterAdminLogin() {
  const {
    login,
    user,
    token
  } = (0, _AuthContext.useAuth)();
  const [formData, setFormData] = (0, _react.useState)({
    email: "",
    password: ""
  });
  const [loading, setLoading] = (0, _react.useState)(false);
  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async e => {
    e.preventDefault();
    const payload = {
      ...formData,
      roles: ["master-admin"]
    };
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.post('/masterLogin', payload);
      if (data.success) {
        login(data.user, data.token);
      } else {
        alert('You know how to login here 🤭');
      }
    } catch (error) {
      console.error('Error login master admin ', error);
    } finally {
      setLoading(false);
    }
  };
  if (user && token) {
    return /*#__PURE__*/_react.default.createElement(_RoleRedirector.default, {
      user: user
    });
  }
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    className: "bt-madmin"
  }, loading && /*#__PURE__*/_react.default.createElement(_Loader.default, null), /*#__PURE__*/_react.default.createElement("div", {
    className: "bt-madmin__card"
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "bt-madmin__tag"
  }, "Restricted access"), /*#__PURE__*/_react.default.createElement(_material.Typography, {
    className: "bt-madmin__title"
  }, "Master Admin"), /*#__PURE__*/_react.default.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Email",
    name: "email",
    value: formData.email,
    onChange: handleChange,
    margin: "normal",
    type: "email",
    required: true,
    sx: fieldSx
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    fullWidth: true,
    label: "Password",
    name: "password",
    value: formData.password,
    onChange: handleChange,
    margin: "normal",
    type: "password",
    required: true,
    sx: fieldSx
  }), /*#__PURE__*/_react.default.createElement(_material.Button, {
    fullWidth: true,
    type: "submit",
    variant: "contained",
    sx: buttonSx
  }, "Log in"))));
}
var _default = exports.default = MasterAdminLogin;