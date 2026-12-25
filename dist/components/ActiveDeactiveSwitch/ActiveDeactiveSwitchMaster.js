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
function ActiveDeactiveSwitchMaster({
  id,
  apiUrl,
  status,
  onStatusChange,
  label = 'Update',
  model
}) {
  const handleToggle = async () => {
    try {
      const payload = {
        model
      };
      const {
        data
      } = await _axiosClient.default.put(`${apiUrl}/${id}`, payload);
      if (onStatusChange) {
        onStatusChange(data);
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };
  return /*#__PURE__*/_react.default.createElement(_material.FormControlLabel, {
    sx: {
      display: 'block'
    },
    control: /*#__PURE__*/_react.default.createElement(_material.Switch, {
      onChange: handleToggle,
      checked: status == 1,
      name: "loading",
      color: "primary"
    }),
    label: label
  });
}
var _default = exports.default = ActiveDeactiveSwitchMaster;