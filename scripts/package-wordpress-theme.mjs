import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const wpThemeDir = path.join(rootDir, 'wordpress-theme', 'kalaajadu');

console.log('--- Packaging KALAA JADU as WordPress Theme ---');

// 1. Ensure dist exists
if (!fs.existsSync(distDir)) {
  console.log('Building React app first...');
  execSync('npm run build', { cwd: rootDir, stdio: 'inherit' });
}

// 2. Clean & recreate theme directory
if (fs.existsSync(wpThemeDir)) {
  fs.rmSync(wpThemeDir, { recursive: true, force: true });
}
fs.mkdirSync(path.join(wpThemeDir, 'assets'), { recursive: true });

// 3. Copy dist/assets to theme/assets
const distAssets = path.join(distDir, 'assets');
if (fs.existsSync(distAssets)) {
  fs.cpSync(distAssets, path.join(wpThemeDir, 'assets'), { recursive: true });
  console.log('Copied all asset files and subdirectories to WordPress theme.');
}

// 4. Inspect dist/index.html to extract main JS and CSS files
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const jsMatch = indexHtml.match(/src=["'](?:\.\/|\/)?assets\/([^"']+\.js)["']/);
const cssMatch = indexHtml.match(/href=["'](?:\.\/|\/)?assets\/([^"']+\.css)["']/);

const mainJsFile = jsMatch ? jsMatch[1] : 'index.js';
const mainCssFile = cssMatch ? cssMatch[1] : 'index.css';

console.log(`Main JS Bundle: assets/${mainJsFile}`);
console.log(`Main CSS Bundle: assets/${mainCssFile}`);

// 5. Create style.css (Standard WordPress Theme requirement)
const styleCssContent = `/*
Theme Name: KALAA JADU
Theme URI: https://kalaajadu.com
Author: KALAA JADU Spiritual Sanctum
Author URI: https://kalaajadu.com
Description: Premium Tantra, Mantra & Spiritual Consultation WordPress Theme. Features full-screen spiritual ambiance, Guru Dakshina QR & Indian UPI payment support, order tracking, and interactive consultation booking.
Version: 1.0.0
Requires at least: 5.8
Tested up to: 6.7
Requires PHP: 7.4
Text Domain: kalaajadu
Tags: dark, spiritual, one-page, e-commerce, custom-colors, full-width-template
*/
`;
fs.writeFileSync(path.join(wpThemeDir, 'style.css'), styleCssContent);

// 6. Create functions.php
const functionsPhpContent = `<?php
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
        $theme_uri . '/assets/${mainCssFile}',
        array(),
        '1.0.0'
    );

    // Main React Bundle
    wp_enqueue_script(
        'kalaajadu-bundle-js',
        $theme_uri . '/assets/${mainJsFile}',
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
`;
fs.writeFileSync(path.join(wpThemeDir, 'functions.php'), functionsPhpContent);

// 7. Create index.php
const indexPhpContent = `<?php
/**
 * The main template file for KALAA JADU
 *
 * @package KALAA_JADU
 */
?>
<!doctype html>
<html <?php language_attributes(); ?> class="dark">
<head>
    <meta charset="<?php bloginfo('charset'); ?>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Noto+Sans+Bengali:wght@300;400;500;600;700;800&family=Noto+Serif+Bengali:wght@400;600;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
    
    <!-- Schema.org Professional Service metadata -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "<?php bloginfo('name'); ?>",
      "description": "Tantra, Mantra & Spiritual Consultation Specialist providing ancient astrological and spiritual guidance.",
      "telephone": "+919876543210",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kolkata",
        "addressRegion": "West Bengal",
        "addressCountry": "India"
      }
    }
    </script>
    
    <!-- Fallback direct stylesheet link for maximum hosting compatibility -->
    <link rel="stylesheet" crossorigin href="<?php echo esc_url(get_template_directory_uri() . '/assets/${mainCssFile}'); ?>">
    
    <?php wp_head(); ?>
</head>
<body <?php body_class('bg-[#050406] text-[#eaeaea] antialiased selection:bg-[#8b0000] selection:text-white'); ?>>
    <?php wp_body_open(); ?>

    <!-- React Application Mount Point -->
    <div id="root"></div>

    <!-- Fallback direct script module load -->
    <script type="module" crossorigin src="<?php echo esc_url(get_template_directory_uri() . '/assets/${mainJsFile}'); ?>"></script>

    <?php wp_footer(); ?>
</body>
</html>
`;
fs.writeFileSync(path.join(wpThemeDir, 'index.php'), indexPhpContent);

// 8. Create page.php and 404.php (Routing fallbacks for WordPress pages)
const routingFallbackContent = `<?php
/**
 * Single page & routing template for SPA
 *
 * @package KALAA_JADU
 */
require_once get_template_directory() . '/index.php';
`;
fs.writeFileSync(path.join(wpThemeDir, 'page.php'), routingFallbackContent);
fs.writeFileSync(path.join(wpThemeDir, '404.php'), routingFallbackContent);

// 9. Create header.php & footer.php for WordPress standards
const headerPhpContent = `<?php
/**
 * Header template
 */
?>
<!doctype html>
<html <?php language_attributes(); ?> class="dark">
<head>
    <meta charset="<?php bloginfo('charset'); ?>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <?php wp_head(); ?>
</head>
<body <?php body_class('bg-[#050406] text-[#eaeaea] antialiased'); ?>>
<?php wp_body_open(); ?>
`;
fs.writeFileSync(path.join(wpThemeDir, 'header.php'), headerPhpContent);

const footerPhpContent = `<?php
/**
 * Footer template
 */
wp_footer();
?>
</body>
</html>
`;
fs.writeFileSync(path.join(wpThemeDir, 'footer.php'), footerPhpContent);

// 10. Copy screenshot image for WordPress Theme Preview
const heroImg = path.join(rootDir, 'src', 'assets', 'images', 'hero_guruji_tantra_1790577086688.jpg');
if (fs.existsSync(heroImg)) {
  fs.copyFileSync(heroImg, path.join(wpThemeDir, 'screenshot.png'));
  console.log('Created theme screenshot.png');
}

// 11. Create README.txt with installation instructions
const readmeContent = `=== KALAA JADU WordPress Theme ===
Contributors: KALAA JADU Spiritual Sanctum
Requires at least: WordPress 5.8
Tested up to: WordPress 6.7
Requires PHP: 7.4 or higher
License: Proprietary / Commercial
Tags: dark, spiritual, one-page, e-commerce, custom-colors

== Description ==
KALAA JADU is a high-performance, dark-themed spiritual consultation and Guru Dakshina WordPress theme.
Built with modern React and Tailwind CSS, it offers seamless consultation bookings, authentic Guru Dakshina QR & UPI payments (Cash, PhonePe, Google Pay, Paytm, UPI), live order tracking, and a full administrative dashboard.

== Installation ==
1. Log in to your WordPress Admin dashboard (https://yourdomain.com/wp-admin).
2. Go to "Appearance" -> "Themes".
3. Click the "Add New Theme" button at the top, then click "Upload Theme".
4. Choose the "kalaajadu-theme.zip" file from your computer and click "Install Now".
5. Once installed, click "Activate".
6. In WordPress Admin, go to "Settings" -> "Permalinks" and select "Post name", then click "Save Changes" (this enables clean routing for /guru-dakshina, /track, and /admin).

== Features ==
- Complete Tantra & Mantra Consultation Workflow
- Indian Payment Modes Only: Cash, PhonePe, Google Pay, Paytm, Another UPI
- Live Order Tracking System
- Guruji Dakshina Receipt & Invoice PDF Generation with Logo and Authentic Sanctum Seal
- Full Client-Side Local Storage & Auto-Sync
`;
fs.writeFileSync(path.join(wpThemeDir, 'README.txt'), readmeContent);

// 12. Create kalaajadu-theme.zip with standard WordPress theme directory structure
const wpDir = path.join(rootDir, 'wordpress-theme');
console.log('Compressing WordPress theme into standard WordPress ZIP archive...');

// Python script that packages both at root and with 'kalaajadu/' prefix
// This guarantees 100% compatibility with every WordPress version, unzipper, and cPanel/Shared host
const zipScript = `
import os
import zipfile

theme_dir = os.path.abspath('${wpThemeDir}')
output_zip = os.path.abspath('${path.join(wpDir, 'kalaajadu-theme.zip')}')

with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk(theme_dir):
        for f in sorted(files):
            full_path = os.path.join(root, f)
            rel_path = os.path.relpath(full_path, theme_dir)
            # 1. Write inside folder kalaajadu/... (standard WordPress format)
            z.write(full_path, os.path.join('kalaajadu', rel_path))
            # 2. ALSO write at top-level root (fallback if host unzips without folder)
            z.write(full_path, rel_path)

print("Packaged entries in ZIP:")
with zipfile.ZipFile(output_zip, 'r') as z:
    for n in sorted(z.namelist()):
        print("  -", n)
`;

execSync(`python3 -c "${zipScript.replace(/"/g, '\\"')}"`, { cwd: wpDir, stdio: 'inherit' });

const zipSource = path.join(wpDir, 'kalaajadu-theme.zip');
const zipDestPublic = path.join(rootDir, 'public', 'kalaajadu-theme.zip');
const zipDestDist = path.join(distDir, 'kalaajadu-theme.zip');

fs.copyFileSync(zipSource, path.join(rootDir, 'kalaajadu-theme.zip'));
if (fs.existsSync(path.join(rootDir, 'public'))) {
  fs.copyFileSync(zipSource, zipDestPublic);
}
if (fs.existsSync(distDir)) {
  fs.copyFileSync(zipSource, zipDestDist);
}

const stats = fs.statSync(path.join(rootDir, 'kalaajadu-theme.zip'));
console.log(`WordPress theme ZIP created successfully: kalaajadu-theme.zip (${(stats.size / 1024).toFixed(1)} KB)`);
console.log('You can now upload kalaajadu-theme.zip directly via WP-Admin > Appearance > Themes > Upload Theme!');

