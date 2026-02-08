const pad = require("tiny-pad");

module.exports = function formatId(n) {
  return pad(n, 5, "0");
};
