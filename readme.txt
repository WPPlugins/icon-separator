=== Icon Separator ===
Contributors:      Mr2P
Tags:              block, separator, SVG, icon, divider
Requires PHP:      8.0
Requires at least: 6.9
Tested up to:      7.2
Stable tag:        1.3.0
License:           GPL-3.0
License URI:       https://www.gnu.org/licenses/gpl-3.0.html
Donate link:       https://boldblocks.net?utm_source=wp.org&utm_campaign=readme&utm_medium=link&utm_content=Icon+Separator+Donate

Add a decorative SVG icon divider to the WordPress block editor.

== Description ==

Create a decorative divider with an SVG icon using the WordPress block editor. Icon Separator builds on the core Separator block, adding an icon between the line segments and controls for styling both.

Choose an icon from the built-in library or use your own SVG. Customize the icon’s size, spacing, position, fill color, and stroke color. Adjust the separator’s line style, color, width, and alignment, with responsive controls for width and vertical margins.

=== Features ===

* Add an SVG icon to a horizontal separator.
* Browse icons from Bootstrap Icons, Ionicons, Dashicons, WordPress Icons, and BoldBlocks dividers.
* Use custom SVG markup or select SVGs from the media library.
* Customize icon width, spacing, position, fill color, and stroke color.
* Style and align the separator line.
* Set separator width and vertical margins responsively.
* Convert between Icon Separator and the core Separator block.

=== How to use ===

1. Add the Icon Separator block in the WordPress editor.
2. Open the icon settings and browse the library, or provide your own SVG.
3. Adjust the icon’s position, size, spacing, and colors.
4. Use the separator settings to style the line and set its width and vertical margins.

Please take a look at [these custom block patterns](https://boldpatterns.net/keywords/separator?utm_source=wp.org&utm_campaign=readme&utm_medium=link&utm_content=Icon+Separator) that use this block to see how it can be applied to real-world sites.

If this plugin is useful for you, please do a quick review and [rate it](https://wordpress.org/support/plugin/icon-separator/reviews/#new-post) on WordPress.org to help us spread the word. I would very much appreciate it.

Please check out my other plugins if you're interested:

- **[Content Blocks Builder](https://wordpress.org/plugins/content-blocks-builder)** - Build custom layouts and blocks visually in the Block Editor without needing a code editor, using only core blocks and native Gutenberg features.
- **[Meta Field Block](https://wordpress.org/plugins/display-a-meta-field-as-block)** - A single block to display custom fields in the Block Editor without coding. It supports ACF, MetaBox, WooCommerce, meta, rest field, shortcode and more. Works everywhere: in the Site Editor (FSE), the Block Editor, inside Query Loop, WooCommerce Product Collection, Term Query blocks, and even in template files.
- **[SVG Block](https://wordpress.org/plugins/svg-block)** - A block to display SVG images as blocks. Useful for images, icons, dividers, and buttons. It allows you to upload SVG images and load them into the icon library.
- **[Breadcrumb Block](https://wordpress.org/plugins/breadcrumb-block)** - A simple breadcrumb trail block that supports JSON-LD structured data and is compatible with WooCommerce.
- **[Block Enhancements](https://wordpress.org/plugins/block-enhancements)** - Adds practical features to blocks like icons, box shadows, transforms, etc.
- **[Counting Number Block](https://wordpress.org/plugins/counting-number-block)** - A block to display numbers with a counting effect
- **[Better YouTube Embed Block](https://wordpress.org/plugins/better-youtube-embed-block)** - A block to solve the performance issue with embedded YouTube videos. It can also embed multiple videos and playlists.

The plugin is developed using @wordpress/create-block.

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins` directory, or install the plugin through the WordPress plugins screen directly.
1. Activate the plugin through the 'Plugins' screen in WordPress


== Frequently Asked Questions ==

= How is Icon Separator different from the core Separator block? =

It adds an SVG icon between the line segments, with controls for styling and positioning the icon. You can also convert between this block and the core Separator block.

= Do I need to provide my own icon? =

No. Choose an icon from the included library, or use your own SVG markup or an SVG from your media library.

= What can I customize? =

You can adjust the icon’s width, spacing, position, fill, and stroke, as well as the separator line’s appearance, width, and alignment.

= Can I use different separator widths and margins on different screen sizes? =

Yes. The block provides responsive controls for separator width and top and bottom margins.

== Screenshots ==

1. Create an icon separator

2. Change the separator's settings

== Changelog ==

= 1.3.0 =
*Release Date - 07 December 2026*

* Requires - PHP 8.0 and WordPress 6.9.
* Improved - Performance on the icon library

= 1.2.5 =
*Release Date - 07 May 2026*

* Improved - Updated inspector control styles

= 1.2.4 =
*Release Date - 22 November 2024*

* Updated - SDK to improve controls and utilities.
* Fixed   - SVGs from the media library overriding icons from the icon library.

= 1.2.3 =
*Release Date - 24 October 2024*

* Updated  - SDK to implement minor UI changes and remove deprecated code
* Improved - Replaced classnames with clsx
* Updated  - Tested compatibility with WP 6.7 and set minimum requirement to WP 6.5
* Added    - Support clientNavigation interactivity

= 1.2.2 =
*Release Date - 23 May 2024*

* Improved - Render line style popup on the left side

= 1.2.1 =
*Release Date - 28 April 2024*

* Updated - icon library
* Removed - Upload SVGs to the media library

= 1.2.0 =
*Release Date - 31 March 2024*

* Added    - Allow uploading and loading SVG icons from the media library
* Improved - Use the ToolPanel for inspector settings
* Improved - Make the line rounded by default
* Updated  - Update SDK

= 1.1.8 =
*Release Date - 23 September 2023*

* Updated - Using the default BorderControl for the line style
* Updated - Update 'Requires at least' to 6.3 for new the spacing sizes control style

= 1.1.7 =
*Release Date - 02 September 2023*

* DEV - Using the default SpacingSizesControl for margin
* DEV - Add Unit and Range control for custom spacing

= 1.1.6 =
*Release Date - 09 August 2023*

* DEV - Update the icon library popup style for WP 6.3
* DEV - Add keywords
* DEV - Refactor code

= 1.1.5 =
*Release Date - 11 March 2023*

* DEV - Update icon library

= 1.1.4 =
*Release Date - 09 February 2023*

* DEV - Add SVGO GUI tool to the SVG help text
* DEV - Update SDK

= 1.1.3 =
*Release Date - 23 October 2022*

* DEV - Refactor SVG controls
* DEV - Replace client caching by loading the icon library from the REST API

= 1.1.2 =
*Release Date - 18 September 2022*

* FIX - Compatibility issue with the Gutenberg plugin

= 1.1.1 =
*Release Date - 16 September 2022*

* FIX - Load all localization text

= 1.1.0 =
*Release Date - 27 July 2022*

* DEV - Support converting from/to core/separator
* DEV - Allow double click to insert icon from the modal

= 1.0.8 =
*Release Date - 30 Jun 2022*

* FIX - Convert inline style to style object

= 1.0.7 =
*Release Date - 20 Jun 2022*

* DEV - Allow uploading icon

= 1.0.6 =
*Release Date - 12 May 2022*

* REFACTOR - Update SDK

= 1.0.5 =
*Release Date - 30 April 2022*

* DEV - Update color format

= 1.0.4 =
*Release Date - 28 April 2022*

* DEV - Add the title to block registration in JS.

= 1.0.3 =
*Release Date - 21 April 2022*

* DEV - Add separator role for accessibility

= 1.0.2 =
*Release Date - 19 April 2022*

* REFACTOR code

= 1.0.1 =
*Release Date - 16 April 2022*

* DEV - Add shortcut keys to the icon library modal, focus on the search box when opening the modal
* DEV - Make it compatible with common themes

= 1.0.0 =
*Release Date - 14 April 2022*
