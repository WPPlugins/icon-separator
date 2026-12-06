<?php
/**
 * The icon library
 *
 * @package   IconSeparator
 * @author    Phi Phan <mrphipv@gmail.com>
 * @copyright Copyright (c) 2022, Phi Phan
 */

namespace IconSeparator;

// Exit if accessed directly.
defined( 'ABSPATH' ) || exit;

if ( ! class_exists( IconLibrary::class ) ) :
	/**
	 * The controller class for icon library.
	 */
	class IconLibrary {
		/**
		 * The transient key of the SVG images of the media library.
		 *
		 * @var string
		 */
		private const MEDIA_SVGS_CACHE_KEY = 'icon_separator_media_svgs';

		/**
		 * Plugin instance
		 *
		 * @var IconLibrary
		 */
		private static $instance;

		/**
		 * A dummy constructor
		 */
		private function __construct() {}

		/**
		 * Initialize the instance.
		 *
		 * @return IconLibrary
		 */
		public static function get_instance() {
			if ( ! isset( self::$instance ) ) {
				self::$instance = new IconLibrary();
			}

			return self::$instance;
		}

		/**
		 * Run main hooks
		 *
		 * @return void
		 */
		public function run() {
			// Add rest api endpoint to query icon library.
			add_action( 'rest_api_init', [ $this, 'register_icon_library_endpoint' ] );

			// Flush the cache of the media library when the attachments
			// change.
			add_action( 'add_attachment', [ $this, 'flush_media_svgs_cache' ] );
			add_action( 'edit_attachment', [ $this, 'flush_media_svgs_cache' ] );
			add_action( 'delete_attachment', [ $this, 'flush_media_svgs_cache' ] );
			add_action( 'wp_update_attachment_metadata', [ $this, 'flush_media_svgs_cache' ] );
		}

		/**
		 * Flush the cached SVG images of the media library.
		 *
		 * @return void
		 */
		public function flush_media_svgs_cache() {
			delete_transient( self::MEDIA_SVGS_CACHE_KEY );
		}


		/**
		 * Build a custom endpoint to query icon library.
		 *
		 * @return void
		 */
		public function register_icon_library_endpoint() {
			register_rest_route(
				'icon-separator/v1',
				'/getIconLibrary/',
				array(
					'methods'             => 'GET',
					'callback'            => [ $this, 'get_icon_library' ],
					'permission_callback' => function () {
						return current_user_can( 'edit_posts' );
					},
				)
			);
		}

			/**
			 * Get icon library.
			 *
			 * @return void
			 */
		public function get_icon_library() {
			// icons file path.
			$icons_file = ICON_SEPARATOR_PATH . 'data/icon-library/icons.json';

			// Send the error if the icons file does not exist.
			if ( ! \file_exists( $icons_file ) ) {
				wp_send_json_error( __( 'The icons.json file does not exist.', 'icon-separator' ), 500 );
			}

			// Parse json.
			$icons = wp_json_file_decode( $icons_file, [ 'associative' => true ] );

			// Send the error if the icons file is not valid.
			if ( ! \is_array( $icons ) ) {
				wp_send_json_error( __( 'The icons.json file is not valid.', 'icon-separator' ), 500 );
			}

			// Query svg images from the media library.
			$media_svg_images = $this->query_svg_images();

			wp_send_json(
				[
					'data'    => $this->merge_icon_sources( $icons, $media_svg_images ),
					'success' => true,
				]
			);
		}

		/**
		 * Merge the SVG images of the media library with the icons of the
		 * icons file.
		 *
		 * @param array $icons     The icons of the icons file.
		 * @param array $media_svg The SVG images of the media library.
		 * @return array
		 */
		private function merge_icon_sources( $icons, $media_svg ) {
			if ( empty( $media_svg ) ) {
				return $icons;
			}

			return array_merge( $media_svg, $icons );
		}

		/**
		 * Query SVG images from the library
		 *
		 * @return array
		 */
		private function query_svg_images() {
			$images = get_posts(
				[
					'post_type'      => 'attachment',
					'post_mime_type' => [ 'image/svg+xml' ],
					'post_status'    => 'any',
					'posts_per_page' => 100,
				]
			);

			if ( empty( $images ) ) {
				$this->flush_media_svgs_cache();

				return [];
			}

			// The media library is read once, the result is cached until
			// the attachments change: the hooks of run() flush the cache.
			$cached = get_transient( self::MEDIA_SVGS_CACHE_KEY );

			if ( false !== $cached ) {
				return $cached;
			}

			$media_svgs = [];

			foreach ( $images as $image ) {
				$file = get_attached_file( $image->ID );

				// The attachments without a file are skipped.
				if ( ! $file || ! \file_exists( $file ) ) {
					continue;
				}

				// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
				$icon = file_get_contents( $file );
				if ( $icon ) {
					$media_svgs[] = [
						'name'       => $image->post_name,
						'title'      => $image->post_title,
						'icon'       => $icon,
						'categories' => [ 'Media Library' ],
						'provider'   => 'Media Library',
					];
				}
			}

			set_transient( self::MEDIA_SVGS_CACHE_KEY, $media_svgs, 12 * HOUR_IN_SECONDS );

			return $media_svgs;
		}
	}

	// Kick start.
	IconLibrary::get_instance()->run();
endif;
