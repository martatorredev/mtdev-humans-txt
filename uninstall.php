<?php
/**
 * Remove plugin options on uninstall.
 *
 * @package MtdevHumansTxt
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

$mtdev_options = array( 'mtdev_humans_txt_content', 'mtdev_add_head_link' );

if ( is_multisite() ) {
	$mtdev_offset     = 0;
	$mtdev_batch_size = 100;

	do {
		$mtdev_site_ids = get_sites(
			array(
				'fields'  => 'ids',
				'number'  => $mtdev_batch_size,
				'offset'  => $mtdev_offset,
				'orderby' => 'id',
				'order'   => 'ASC',
			)
		);

		foreach ( $mtdev_site_ids as $mtdev_site_id ) {
			switch_to_blog( $mtdev_site_id );

			foreach ( $mtdev_options as $mtdev_option ) {
				delete_option( $mtdev_option );
			}

			restore_current_blog();
		}

		$mtdev_offset += $mtdev_batch_size;

		$mtdev_site_count = count( $mtdev_site_ids );

	} while ( $mtdev_site_count === $mtdev_batch_size );
} else {
	foreach ( $mtdev_options as $mtdev_option ) {
		delete_option( $mtdev_option );
	}
}
