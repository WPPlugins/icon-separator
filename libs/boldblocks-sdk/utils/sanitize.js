/**
 * External dependencies
 */
import DOMPurify from "dompurify";

/**
 * WordPress dependencies
 */
import { cleanForSlug } from "@wordpress/url";

/**
 * Internal dependencies
 */

/**
 * Sanitize slug
 */
export { cleanForSlug as sanitizeSlug };

/**
 * Sanitize raw SVG string
 *
 * @param {String} dirty
 * @returns {String}
 */
export const sanitizeSVG = (dirty) => {
  return DOMPurify.sanitize(dirty, {
    USE_PROFILES: { svg: true, svgFilters: true },
  });
};

/**
 * Remove HTML tag from string
 */
export const sanitizeHTMLTag = ( dirty ) => {
  return dirty.replace( /(<([^>]+)>)/gi, "" );
};

/**
 * Sanitize the markup of an icon before it is rendered or submitted
 *
 * The icons of the media library are rendered with dangerouslySetInnerHTML
 * and are stored in the post content. Both require the markup to be
 * sanitized, a file that was added to the media library without the upload
 * filter can contain scripts and event handlers.
 *
 * @param {String} dirty
 * @returns {String}
 */
export const getSafeIconMarkup = ( dirty ) => {
  if ( ! dirty || "string" !== typeof dirty ) {
    return "";
  }

  return sanitizeSVG( dirty );
};
