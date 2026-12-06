/**
 * External dependencies
 */
import clsx from "clsx";

/**
 * WordPress dependencies
 */
import { useMemo } from "@wordpress/element";

/**
 * Internal dependencies
 */
import { InlineSVG } from "../libs/boldblocks-sdk/components/svgs";
import { getSVGStyles } from "./utils";

/**
 * Render block content
 *
 * @param {Object}  attributes            The block attributes.
 * @param {boolean} attributes.ariaHidden Whether the icon is hidden for
 *                                        the screen readers, the
 *                                        versions before 1.3 saved the
 *                                        icon without the attribute.
 * @return {WPElement} Element to render.
 */
export const BlockInner = (attributes) => {
  const {
    icon,
    iconPosition = "center",
    justifyAlignment = "center",
    ariaHidden = true,
  } = attributes;

  return (
    <div
      className={clsx(
        "wp-block-boldblocks-icon-separator__inner",
        `icon-${iconPosition}`,
        `is-align-${justifyAlignment}`,
      )}
      style={{ ...getSVGStyles({ attributes }) }}
    >
      <InlineSVG aria-hidden={ariaHidden ? "true" : undefined} markup={icon} />
    </div>
  );
};

/**
 * Prevent from unnecessary InlineSVG render
 *
 * @param {Object} attributes The block attributes.
 * @return {WPElement} Element to render.
 */
export const useBlockInner = (attributes) => {
  const blockInner = useMemo(() => {
    return <BlockInner {...attributes} />;
  }, [attributes]);

  return blockInner;
};
