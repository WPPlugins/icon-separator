/**
 * WordPress dependencies
 */
import { useBlockProps } from "@wordpress/block-editor";

/**
 * Internal dependencies
 */
import { BlockInner } from "./block-inner";
import { getBlockStyles } from "./utils";
import { attributes } from "./block.json";

/**
 * The attributes of the deprecated versions: the migration attribute
 * selects the function that renders the colors, the versions before 1.0.5
 * saved the colors in the old format.
 *
 * @param {boolean} colorFormatV1 Whether the colors are rendered in the
 *                                old format.
 * @return {Object} The attributes of the deprecated versions.
 */
const deprecatedAttributes = (colorFormatV1) => ({
  ...attributes,
  deprecatedCSSColorV1: {
    type: "boolean",
    default: colorFormatV1,
  },
});

/**
 * The save function of the versions that saved the wrapper with the
 * separator role, the icon without the aria-hidden attribute.
 *
 * @param {Object} props The block props.
 * @return {WPElement} Element to render.
 */
const saveWithRole = (props) => {
  const { className, attributes: blockAttributes } = props;

  return (
    <div
      {...useBlockProps.save({
        className,
        style: getBlockStyles(props),
        role: "separator",
      })}
    >
      <BlockInner ariaHidden={false} {...blockAttributes} />
    </div>
  );
};

/**
 * Deprecated
 */
export default [
  {
    // The versions 1.0.1 and 1.0.2 saved the wrapper without the
    // role="separator" attribute and the colors in the old format.
    attributes: deprecatedAttributes(true),
    save(props) {
      const { className, attributes: blockAttributes } = props;

      return (
        <div
          {...useBlockProps.save({
            className,
            style: getBlockStyles(props),
          })}
        >
          <BlockInner ariaHidden={false} {...blockAttributes} />
        </div>
      );
    },
  },
  {
    // The versions 1.0.3 and 1.0.4 saved the separator role with the old
    // color format.
    attributes: deprecatedAttributes(true),
    save: saveWithRole,
  },
  {
    // The versions 1.0.5 to 1.2.5 saved the colors in the current format
    // and the icon without the aria-hidden attribute.
    attributes: deprecatedAttributes(false),
    save: saveWithRole,
  },
];
