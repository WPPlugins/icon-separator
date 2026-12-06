/**
 * External dependencies
 */

/**
 * WordPress dependencies
 */

/**
 * Internal dependencies
 */
import { getSVGNode, parseInlineStyle } from "../../utils";

// The namespace of the elements of an SVG.
const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

/**
 * Build a react component SVG from svg markup
 *
 * @param {InlineSVGProps}
 *
 * @returns {ReactComponent}
 */
const InlineSVG = ( {
  instanceId,
  markup = "",
  title = "",
  description = "",
  preserveAspectRatio,
  sanitizeAttribute = ( name, value ) => value,
  deprecatedSVGLabelledby = false,
  ...otherProps
} ) => {
  // The markup is sanitized when it is parsed into a DOM node.
  const svgNode = getSVGNode( markup );
  if ( ! svgNode ) {
    return null;
  }

  // Remove xmlns
  // svgNode.removeAttribute("xmlns");

  // Override preserveAspectRatio attribute
  if ( !! preserveAspectRatio ) {
    svgNode.setAttribute( "preserveAspectRatio", preserveAspectRatio );
  }

  // The title and the description are the attributes of the block, they
  // are text. They are added with the DOM API, they are never parsed as
  // markup.
  if ( !! title || !! description ) {
    // Get/create an id for the svg element.
    let svgId = svgNode.getAttribute( "id" );
    if ( ! svgId ) {
      svgId = `svg_block_${ instanceId }`;
      svgNode.setAttribute( "id", svgId );
    }

    const titleId = `${ svgId }_title`;
    const descId = `${ svgId }_desc`;

    let labelledby;
    let describedby;
    if ( deprecatedSVGLabelledby ) {
      if ( !! title && !! description ) {
        labelledby = `${ titleId } ${ descId }`;
      } else if ( !! title ) {
        labelledby = `${ titleId }`;
      } else if ( !! description ) {
        labelledby = `${ descId }`;
      }
    } else {
      if ( !! title ) {
        labelledby = `${ titleId }`;
      }

      if ( !! description ) {
        describedby = `${ descId }`;
      }
    }

    // The description is added first, the title is added before it.
    if ( !! description ) {
      const descNode = document.createElementNS( SVG_NAMESPACE, "desc" );
      descNode.setAttribute( "id", descId );
      descNode.textContent = description;
      svgNode.insertBefore( descNode, svgNode.firstChild );
    }

    if ( !! title ) {
      const titleNode = document.createElementNS( SVG_NAMESPACE, "title" );
      titleNode.setAttribute( "id", titleId );
      titleNode.textContent = title;
      svgNode.insertBefore( titleNode, svgNode.firstChild );
    }

    if ( labelledby ) {
      svgNode.setAttribute( "aria-labelledby", labelledby );
    }

    if ( describedby ) {
      svgNode.setAttribute( "aria-describedby", describedby );
    }

    svgNode.setAttribute( "role", "img" );
  }

  const svgProps = {};
  const attributes = svgNode.attributes;

  if ( attributes && attributes.length > 0 ) {
    for ( let i = 0; i < attributes.length; i++ ) {
      let key = attributes[ i ].name;
      let attrValue = attributes[ i ].value;
      if ( key === "class" ) {
        key = "className";
      } else if ( key === "style" ) {
        if ( attrValue ) {
          attrValue = parseInlineStyle( attrValue );
        } else {
          attrValue = {};
        }
      }

      svgProps[ key ] = sanitizeAttribute( key, attrValue );
    }
  }

  return (
    <svg
      { ...svgProps }
      { ...otherProps }
      dangerouslySetInnerHTML={ { __html: svgNode.innerHTML } }
    />
  );
};

export default InlineSVG;
