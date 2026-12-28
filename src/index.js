const fs = require('node:fs').promises
const postcss = require('./postcss.js')

/**
 * Add vendor prefixes and minify CSS.
 *
 * @param {string} filePath - Absolute path to file.
 * @param {object | null} options - Options.
 * @returns {Promise<string>} Vendor prefixed and minified CSS.
 * @public
 */
module.exports = async function (filePath, options = {}) {
  /* eslint-disable unicorn/prefer-type-error -- Keep the public Error type for invalid arguments. */
  if (typeof filePath !== 'string') throw new Error(`'filePath' must be a string`)
  if (typeof options !== 'object') throw new Error(`'opts' must be undefined or an object`)
  /* eslint-enable unicorn/prefer-type-error */

  options = Object.assign(
    {
      optimize: false,
    },
    options,
  )

  const output = await fs.readFile(filePath, 'utf8')

  return postcss(filePath, output, options)
}

/**
 * Tell Rosid with which file extension it should load the file.
 *
 * @param {object | null} options - Options.
 * @returns {string} File extension.
 * @public
 */
module.exports.in = function (options) {
  return options == null || options.in == null ? '.css' : options.in
}

/**
 * Tell Rosid with which file extension it should save the file.
 *
 * @param {object | null} options - Options.
 * @returns {string} File extension.
 * @public
 */
module.exports.out = function (options) {
  return options == null || options.out == null ? '.css' : options.out
}

/**
 * Attach an array to the function, which contains a list of file patterns used by the handler. The array will be used
 * by Rosid for caching purposes.
 *
 * @public
 */
module.exports.cache = ['**/*.css']
