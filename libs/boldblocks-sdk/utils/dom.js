/**
 * Internal dependencies
 */
import { sanitizeSVG } from "./sanitize.js";

/**
 * Parse a markup into a DOM node.
 *
 * The markup is parsed with the property innerHTML of a detached element,
 * the browser parses it while it builds the node. The markup comes from
 * the content of a post, it is sanitized before it is parsed, so an event
 * handler or a script of the markup is never created.
 *
 * @param {String} markup The markup of the SVG.
 * @returns {Element|null} The SVG element, null when the markup has no SVG.
 */
export const getSVGNode = ( markup ) => {
  if ( ! markup ) {
    return null;
  }

  const tempNode = document.createElement( "div" );
  tempNode.innerHTML = sanitizeSVG( markup );

  if (
    tempNode.firstElementChild &&
    tempNode.firstElementChild?.nodeName === "svg"
  ) {
    return tempNode.firstElementChild;
  }

  return null;
};

export function parseInlineStyle( style ) {
  const template = document.createElement( "template" );
  template.setAttribute( "style", style );
  return Object.entries( template.style )
    .filter( ( [ key ] ) => ! /^[0-9]+$/.test( key ) )
    .filter( ( [ , value ] ) => Boolean( value ) )
    .reduce( ( acc, [ key, value ] ) => ( { ...acc, [ key ]: value } ), {} );
}

// Shout-out Angus Croll (https://goo.gl/pxwQGp)
export const toType = ( object ) => {
  if ( object === null || object === undefined ) {
    return `${ object }`;
  }

  return Object.prototype.toString
    .call( object )
    .match( /\s([a-z]+)/i )[ 1 ]
    .toLowerCase();
};
