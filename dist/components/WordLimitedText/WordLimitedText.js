"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = WordLimitedText;
var _material = require("@mui/material");
function WordLimitedText({
  text,
  wordLimit = 20
}) {
  const words = text?.split(" ");
  const limitedText = words.length > wordLimit ? words.slice(0, wordLimit).join(" ") + "..." : text;
  return /*#__PURE__*/React.createElement(_material.Typography, {
    variant: "body1"
  }, limitedText);
}