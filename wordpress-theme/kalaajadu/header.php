<?php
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
