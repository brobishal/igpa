<?php
/**
 * Settings > Institute details.
 */

defined( 'ABSPATH' ) || exit;

function igpa_setting_fields() {
	return array(
		'email'        => 'Email',
		'phone'        => 'Phone',
		'address'      => 'Address',
		'registration' => 'Registration text (footer)',
		'profile_pdf'  => 'Profile PDF address',
		'webhook'      => 'Newsletter tool address (optional webhook)',
		'show_samples' => 'Show sample podcast episodes and videos',
		'social_linkedin' => 'LinkedIn page address',
		'social_facebook' => 'Facebook page address',
		'social_x'        => 'X account address',
		'social_youtube'  => 'YouTube channel address',
		'social_spotify'  => 'Spotify show address',
		'social_whatsapp' => 'WhatsApp Channel address',
		'turnstile_site'   => 'Cloudflare Turnstile site key (contact form)',
		'turnstile_secret' => 'Cloudflare Turnstile secret key',
		'plausible'        => 'Plausible analytics domain (for example igpa.org.np)',
	);
}

function igpa_setting( $key ) {
	$saved = get_option( 'igpa_settings', array() );
	if ( isset( $saved[ $key ] ) ) {
		return $saved[ $key ];
	}
	$site     = igpa_data( 'site' );
	$defaults = array(
		'email'        => $site['email'] ?? '',
		'phone'        => $site['phone'] ?? '',
		'address'      => $site['address'] ?? '',
		'registration' => $site['registration'] ?? '',
		'show_samples' => '0',
	);
	return $defaults[ $key ] ?? '';
}

add_action(
	'admin_init',
	function () {
		register_setting(
			'igpa_settings',
			'igpa_settings',
			array(
				'sanitize_callback' => function ( $input ) {
					$clean = array();
					foreach ( array_keys( igpa_setting_fields() ) as $key ) {
						$clean[ $key ] = sanitize_textarea_field( $input[ $key ] ?? '' );
					}
					return $clean;
				},
			)
		);
	}
);

add_action(
	'admin_menu',
	function () {
		add_options_page(
			'Institute details',
			'Institute details',
			'manage_options',
			'igpa-settings',
			function () {
				echo '<div class="wrap"><h1>Institute details</h1><form method="post" action="options.php"><table class="form-table">';
				settings_fields( 'igpa_settings' );
				foreach ( igpa_setting_fields() as $key => $label ) {
					$name = "igpa_settings[$key]";
					echo '<tr><th>' . esc_html( $label ) . '</th><td>';
					if ( 'show_samples' === $key ) {
						printf( '<input type="checkbox" name="%s" value="1" %s>', esc_attr( $name ), checked( igpa_setting( $key ), '1', false ) );
					} elseif ( 'registration' === $key ) {
						printf( '<textarea class="large-text" rows="3" name="%s">%s</textarea>', esc_attr( $name ), esc_textarea( igpa_setting( $key ) ) );
					} else {
						printf( '<input type="text" class="regular-text" name="%s" value="%s">', esc_attr( $name ), esc_attr( igpa_setting( $key ) ) );
					}
					echo '</td></tr>';
				}
				echo '</table>';
				submit_button();
				echo '</form></div>';
			}
		);
	}
);
