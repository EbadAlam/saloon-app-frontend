
require("@babel/register")({
  presets: [
    "@babel/preset-env",
    "@babel/preset-react"
  ],
  extensions: [".js"],
  ignore: [/node_modules/],
});

module.exports = require("./server");
