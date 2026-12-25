"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _axiosClient = _interopRequireDefault(require("../../axios-client"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
function ActiveDeactiveSwitch({
  id,
  apiUrl,
  status,
  onStatusChange,
  label = 'Update',
  modal = ''
}) {
  const [loading, setLoading] = (0, _react.useState)(false);
  const handleToggle = async () => {
    if (loading) return;
    let newStatus = '';
    if (modal == 'blog') {
      newStatus = status === 'published' ? 'draft' : 'published';
    } else {
      newStatus = status === 'active' ? 'inactive' : 'active';
    }
    setLoading(true);
    try {
      const {
        data
      } = await _axiosClient.default.put(`${apiUrl}/${id}`, {
        status: newStatus
      });
      if (onStatusChange) {
        onStatusChange(data);
      }
    } catch (err) {
      console.error('Failed to update status:', err);
      if (onStatusChange) {
        onStatusChange({
          success: false,
          message: err?.response?.data?.message || 'Failed to update status. Please try again.'
        });
      }
    } finally {
      setLoading(false);
    }
  };
  return /*#__PURE__*/_react.default.createElement(_material.FormControlLabel, {
    sx: {
      display: 'block'
    },
    control: loading ? /*#__PURE__*/_react.default.createElement(_material.CircularProgress, {
      size: 20,
      sx: {
        margin: '9px 12px'
      }
    }) : /*#__PURE__*/_react.default.createElement(_material.Switch, {
      onChange: handleToggle,
      checked: modal == 'blog' ? status === 'published' : status === 'active',
      name: "loading",
      color: "primary"
    }),
    label: label
  });
}
var _default = exports.default = ActiveDeactiveSwitch;