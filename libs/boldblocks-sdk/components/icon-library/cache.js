/**
 * The cache of the markup of the icons that was sanitized.
 *
 * The icons of the library are rendered with dangerouslySetInnerHTML, so the
 * markup of every icon is sanitized before it is rendered and before it is
 * submitted. The library holds more than four thousand icons, so the
 * sanitizing of the markup of all of the icons takes seconds.
 *
 * The editor mounts the modal of the library every time it is opened, the
 * cache keeps the markup that was sanitized so it is not sanitized again.
 * The sanitizing of a markup always returns the same result, the cache does
 * not hold a markup that is not safe.
 */
import { getSafeIconMarkup } from "../../utils";

// The markup of the icons that was sanitized.
const cache = new Map();

/**
 * Sanitize the markup of an icon and keep the result.
 *
 * @param {string} dirty The markup of the icon.
 * @return {string} The markup that is safe.
 */
export const getCachedIconMarkup = ( dirty ) => {
  if ( ! dirty || "string" !== typeof dirty ) {
    return "";
  }

  if ( ! cache.has( dirty ) ) {
    cache.set( dirty, getSafeIconMarkup( dirty ) );
  }

  return cache.get( dirty );
};
