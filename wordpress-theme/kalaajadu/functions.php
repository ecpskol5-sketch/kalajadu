<?php
/**
 * KALAA JADU WordPress Theme Functions
 *
 * @package KALAA_JADU
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

function kalaajadu_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('custom-logo');
}
add_action('after_setup_theme', 'kalaajadu_theme_setup');

function kalaajadu_enqueue_scripts() {
    $theme_uri = get_template_directory_uri();
    
    // Google Fonts for Bengali & Cinematic Typography
    wp_enqueue_style(
        'kalaajadu-google-fonts',
        'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Noto+Sans+Bengali:wght@300;400;500;600;700;800&family=Noto+Serif+Bengali:wght@400;600;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
        array(),
        null
    );

    // Main Theme CSS
    wp_enqueue_style(
        'kalaajadu-bundle-css',
        $theme_uri . '/assets/index-dHFlkRHE.css',
        array(),
        '1.0.0'
    );

    // Main React Bundle
    wp_enqueue_script(
        'kalaajadu-bundle-js',
        $theme_uri . '/assets/index-CwSc_6k0.js',
        array(),
        '1.0.0',
        true
    );
}
add_action('wp_enqueue_scripts', 'kalaajadu_enqueue_scripts');

// Ensure the React bundle script tag has type="module"
function kalaajadu_add_type_attribute($tag, $handle, $src) {
    if ('kalaajadu-bundle-js' === $handle) {
        return '<script type="module" crossorigin src="' . esc_url($src) . '"></script>';
    }
    return $tag;
}
add_filter('script_loader_tag', 'kalaajadu_add_type_attribute', 10, 3);

// Support client-side routing in WordPress (flushes rewrite rules)
function kalaajadu_spa_rewrite_rules() {
    add_rewrite_rule('^(guru-dakshina|track|admin)/?$', 'index.php', 'top');
}
add_action('init', 'kalaajadu_spa_rewrite_rules');

function kalaajadu_flush_rewrites() {
    kalaajadu_spa_rewrite_rules();
    flush_rewrite_rules();
}
register_activation_hook(__FILE__, 'kalaajadu_flush_rewrites');
