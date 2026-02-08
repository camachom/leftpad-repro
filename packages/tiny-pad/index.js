module.exports = function tinyPad(str, len, ch = " ") {
    str = String(str);
    if (str.length >= len) return str;
    return ch.repeat(len - str.length) + str;
  };
  