"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _material = require("@mui/material");
var _SnackBarContext = require("../../contexts/SnackBarContext");
var cache;
function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var r, c, a = Object.defineProperty, n = { __proto__: null, default: e }; if (Object(e) !== e) return n; if (cache || "function" != typeof WeakMap || (cache = new WeakMap()), cache) { if (cache.has(e)) return cache.get(e); cache.set(e, n); } for (c in e) "default" !== c && {}.hasOwnProperty.call(e, c) && ((r = a && Object.getOwnPropertyDescriptor(e, c)) && (r.get || r.set) ? a(n, c, r) : n[c] = e[c]); return n; }
const AddReviewForm = ({
  onSubmit,
  storeId,
  userId,
  storeUsers = []
}) => {
  const [rating, setRating] = (0, _react.useState)(0);
  const [review, setReview] = (0, _react.useState)("");
  const [title, setTitle] = (0, _react.useState)("");
  const [showForm, setShowForm] = (0, _react.useState)(false);
  const [targetUserId, setTargetUserId] = (0, _react.useState)("");
  const [loading, setLoading] = (0, _react.useState)(false);
  const [alertMessage, setAlertMessage] = (0, _react.useState)("");
  const {
    showSnackbar
  } = (0, _SnackBarContext.useSnackbar)();
  (0, _react.useEffect)(() => {
    if (alertMessage) {
      showSnackbar(alertMessage, "error");
    }
  }, [alertMessage]);
  const handleSubmit = async e => {
    e.preventDefault();
    setAlertMessage("");
    if (!rating) return setAlertMessage("Please provide a rating.");
    setLoading(true);
    const payload = {
      store_id: storeId,
      reviewer_id: userId,
      rating,
      review,
      title,
      reviewee_id: targetUserId || null
    };
    try {
      await onSubmit(payload);
      setRating(0);
      setReview("");
      setTargetUserId("");
    } catch (err) {
      console.error(err);
      alert("Failed to submit review");
    } finally {
      setLoading(false);
    }
  };
  return /*#__PURE__*/_react.default.createElement(_material.Box, {
    component: "form",
    onSubmit: handleSubmit,
    className: `reviewFormDiv ${showForm ? 'show' : ''}`,
    sx: {
      display: "flex",
      flexDirection: "column",
      border: "1px solid #ddd",
      borderRadius: 2,
      mx: "auto",
      mt: 4
    }
  }, /*#__PURE__*/_react.default.createElement(_material.Typography, {
    variant: "h6",
    onClick: () => setShowForm(!showForm),
    sx: {
      cursor: "pointer"
    }
  }, "Write a Review"), /*#__PURE__*/_react.default.createElement("div", {
    className: "addReviewForm"
  }, /*#__PURE__*/_react.default.createElement(_material.Rating, {
    name: "rating",
    value: rating,
    onChange: (_, newValue) => setRating(newValue),
    precision: 0.5
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Tagline",
    rows: 4,
    value: title,
    onChange: e => setTitle(e.target.value),
    required: true
  }), /*#__PURE__*/_react.default.createElement(_material.TextField, {
    label: "Your review",
    multiline: true,
    rows: 4,
    value: review,
    onChange: e => setReview(e.target.value),
    required: true
  }), storeUsers.length > 0 && /*#__PURE__*/_react.default.createElement(_material.FormControl, {
    fullWidth: true
  }, /*#__PURE__*/_react.default.createElement(_material.InputLabel, {
    id: "target-user-label"
  }, "Select store user (optional)"), /*#__PURE__*/_react.default.createElement(_material.Select, {
    labelId: "target-user-label",
    value: targetUserId,
    label: "Select store user (optional)",
    onChange: e => setTargetUserId(e.target.value)
  }, /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    value: ""
  }, "None"), storeUsers.map(user => /*#__PURE__*/_react.default.createElement(_material.MenuItem, {
    key: user.user?.id,
    value: user.user?.id
  }, user.user?.username || user.user?.name || `User #${user.user?.id}`)))), /*#__PURE__*/_react.default.createElement(_material.Button, {
    type: "submit",
    variant: "contained",
    disabled: loading,
    sx: {
      background: "#333333"
    }
  }, loading ? "Submitting..." : "Submit Review")));
};
var _default = exports.default = AddReviewForm;