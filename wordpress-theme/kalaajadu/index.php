<?php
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
    <link rel="stylesheet" crossorigin href="<?php echo esc_url(get_template_directory_uri() . '/assets/index-dHFlkRHE.css'); ?>">
    
    <?php wp_head(); ?>
</head>
<body <?php body_class('bg-[#050406] text-[#eaeaea] antialiased selection:bg-[#8b0000] selection:text-white'); ?>>
    <?php wp_body_open(); ?>

    <!-- React Application Mount Point -->
    <div id="root"></div>

    <!-- Fallback direct script module load -->
    <script type="module" crossorigin src="<?php echo esc_url(get_template_directory_uri() . '/assets/index-CwSc_6k0.js'); ?>"></script>

    <?php wp_footer(); ?>
</body>
</html>
