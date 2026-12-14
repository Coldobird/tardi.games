// Sandboxed game frames have an opaque origin. Embed the font so they
// don't need cross-origin font access to the public asset bucket.
module.exports = function (bytes) {
  return 'export default "data:font/ttf;base64,' + bytes.toString('base64') + '"'
}
module.exports.raw = true
