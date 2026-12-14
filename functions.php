<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function rf_kpop_setup() {
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'custom-logo', array(
		'height'      => 60,
		'width'       => 260,
		'flex-height' => true,
		'flex-width'  => true,
	) );
	add_editor_style( 'style.css' );
}
add_action( 'after_setup_theme', 'rf_kpop_setup' );

function rf_kpop_register_nav_menus() {
	register_nav_menus( array(
		'primary' => __( 'Menú Principal (Cabecera)', 'revista-fan-kpop' ),
	) );
}
add_action( 'init', 'rf_kpop_register_nav_menus' );

function rf_kpop_enqueue_assets() {
	wp_enqueue_style(
		'rf-kpop-google-fonts',
		'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
		array(),
		null
	);

	wp_enqueue_style(
		'rf-kpop-style',
		get_stylesheet_uri(),
		array( 'rf-kpop-google-fonts' ),
		wp_get_theme()->get( 'Version' )
	);

	wp_enqueue_script(
		'rf-kpop-ui',
		get_template_directory_uri() . '/assets/js/rf-ui.js',
		array(),
		wp_get_theme()->get( 'Version' ),
		true
	);
}
add_action( 'wp_enqueue_scripts', 'rf_kpop_enqueue_assets' );

// Inyectar script inline o asegurar que el modo oscuro se aplique sin parpadeo (FOUC prevention)
function rf_kpop_dark_mode_script() {
	?>
	<script>
		(function() {
			try {
				var savedMode = localStorage.getItem('rf_dark_mode');
				if (savedMode === 'true' || (savedMode === null && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
					document.documentElement.classList.add('dark-mode');
					document.body.classList.add('dark-mode');
				}
			} catch (e) {}
		})();
	</script>
	<?php
}
add_action( 'wp_head', 'rf_kpop_dark_mode_script', 0 );

function rf_kpop_register_pattern_categories() {
	register_block_pattern_category(
		'revista-fan',
		array( 'label' => __( 'Revista Fan K-pop', 'revista-fan-kpop' ) )
	);
}
add_action( 'init', 'rf_kpop_register_pattern_categories' );
