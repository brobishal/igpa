<?php
/**
 * Newsletter sign-ups. Saved under "Subscribers", and passed to a newsletter tool when one is set.
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'igpa/v1',
			'/subscribe',
			array(
				'methods'             => 'POST',
				'permission_callback' => '__return_true', // A public sign-up form.
				'callback'            => 'igpa_subscribe',
			)
		);
	}
);

function igpa_subscribe( WP_REST_Request $request ) {
	$reply = fn( $message, $status = 200 ) => new WP_REST_Response( array( 'message' => $message ), $status );
	$email = sanitize_email( (string) $request->get_param( 'email' ) );
	if ( ! is_email( $email ) || strlen( $email ) > 254 ) {
		return $reply( 'Please enter a valid email address.', 400 );
	}
	// At most ten tries an hour from one address.
	$limit = 'igpa_sub_' . md5( $_SERVER['REMOTE_ADDR'] ?? '' );
	$tries = (int) get_transient( $limit );
	if ( $tries >= 10 ) {
		return $reply( 'Too many tries. Please try again later.', 429 );
	}
	set_transient( $limit, $tries + 1, HOUR_IN_SECONDS );

	$lists   = array_values( array_intersect( array( 'monthly', 'publications', 'events' ), (array) $request->get_param( 'lists' ) ) );
	$webhook = igpa_setting( 'webhook' );
	if ( $webhook ) {
		$sent = wp_remote_post(
			$webhook,
			array(
				'headers' => array( 'Content-Type' => 'application/json' ),
				'body'    => wp_json_encode( compact( 'email', 'lists' ) ),
				'timeout' => 10,
			)
		);
		if ( is_wp_error( $sent ) || wp_remote_retrieve_response_code( $sent ) >= 300 ) {
			return $reply( 'Sign-up failed. Please try again later.', 502 );
		}
	}
	$found = get_posts( array( 'post_type' => 'igpa_subscriber', 'title' => $email, 'post_status' => 'private', 'numberposts' => 1 ) );
	wp_insert_post(
		array(
			'ID'           => $found ? $found[0]->ID : 0,
			'post_type'    => 'igpa_subscriber',
			'post_status'  => 'private',
			'post_title'   => $email,
			'post_content' => implode( ', ', $lists ),
		)
	);
	return $reply( $webhook ? 'Thank you. Check your inbox to confirm.' : 'Thank you. You have been added to our list.' );
}

add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'igpa/v1',
			'/contact',
			array(
				'methods'             => 'POST',
				'permission_callback' => '__return_true', // A public contact form.
				'callback'            => 'igpa_contact',
			)
		);
	}
);

function igpa_contact( WP_REST_Request $request ) {
	$reply = fn( $message, $status = 200 ) => new WP_REST_Response( array( 'message' => $message ), $status );
	$sent  = 'Thank you. Your message has been sent.';
	// People never see this field; programs fill it in.
	if ( $request->get_param( 'website' ) ) {
		return $reply( $sent );
	}
	$name    = sanitize_text_field( (string) $request->get_param( 'name' ) );
	$email   = sanitize_email( (string) $request->get_param( 'email' ) );
	$subject = sanitize_text_field( (string) $request->get_param( 'subject' ) );
	$message = sanitize_textarea_field( (string) $request->get_param( 'message' ) );
	if ( ! $name || ! is_email( $email ) || ! $message || strlen( $message ) > 5000 ) {
		return $reply( 'Please fill in your name, a valid email address and a message.', 400 );
	}
	// At most five messages an hour from one address.
	$ip    = $_SERVER['REMOTE_ADDR'] ?? '';
	$limit = 'igpa_msg_' . md5( $ip );
	$tries = (int) get_transient( $limit );
	if ( $tries >= 5 ) {
		return $reply( 'Too many messages. Please try again later.', 429 );
	}
	set_transient( $limit, $tries + 1, HOUR_IN_SECONDS );

	$secret = igpa_setting( 'turnstile_secret' );
	if ( $secret && igpa_setting( 'turnstile_site' ) ) {
		$check = wp_remote_post(
			'https://challenges.cloudflare.com/turnstile/v0/siteverify',
			array( 'body' => array( 'secret' => $secret, 'response' => (string) $request->get_param( 'cf-turnstile-response' ), 'remoteip' => $ip ) )
		);
		if ( is_wp_error( $check ) || empty( json_decode( wp_remote_retrieve_body( $check ), true )['success'] ) ) {
			return $reply( 'The spam check failed. Please reload the page and try again.', 400 );
		}
	}
	$organisation = sanitize_text_field( (string) $request->get_param( 'organisation' ) );
	$to           = igpa_setting( 'email' );
	$ok           = wp_mail( $to, "Website: $subject", "$message\n\n$name\n$organisation\n$email", array( "Reply-To: $email" ) );
	return $ok ? $reply( $sent ) : $reply( "Your message could not be sent. Please email $to.", 502 );
}
