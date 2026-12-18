<?php
/**
 * rendering functions and definitions
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package rendering
 */

if ( ! defined( '_S_VERSION' ) ) {
	define( '_S_VERSION', '1.0.2' );
}

/**
 * Sets up theme defaults and registers support for various WordPress features.
 *
 * Note that this function is hooked into the after_setup_theme hook, which
 * runs before the init hook. The init hook is too late for some features, such
 * as indicating support for post thumbnails.
 */
function rendering_setup() {
	/*
		* Make theme available for translation.
		* Translations can be filed in the /languages/ directory.
		* If you're building a theme based on rendering, use a find and replace
		* to change 'rendering' to the name of your theme in all the template files.
		*/
	load_theme_textdomain( 'rendering', get_template_directory() . '/languages' );

	// Add default posts and comments RSS feed links to head.
	add_theme_support( 'automatic-feed-links' );

	/*
		* Let WordPress manage the document title.
		* By adding theme support, we declare that this theme does not use a
		* hard-coded <title> tag in the document head, and expect WordPress to
		* provide it for us.
		*/
	add_theme_support( 'title-tag' );

	/*
		* Enable support for Post Thumbnails on posts and pages.
		*
		* @link https://developer.wordpress.org/themes/functionality/featured-images-post-thumbnails/
		*/
	add_theme_support( 'post-thumbnails' );

	// This theme uses wp_nav_menu() in one location.
	register_nav_menus(
		array(
			'menu-1' => esc_html__( 'Primary', 'rendering' ),
		)
	);

	/*
		* Switch default core markup for search form, comment form, and comments
		* to output valid HTML5.
		*/
	add_theme_support(
		'html5',
		array(
			'search-form',
			'comment-form',
			'comment-list',
			'gallery',
			'caption',
			'style',
			'script',
		)
	);

	

	// Add theme support for selective refresh for widgets.
	add_theme_support( 'customize-selective-refresh-widgets' );

	
}
add_action( 'after_setup_theme', 'rendering_setup' );


/**
 * Enqueue scripts and styles.
 */
function rendering_scripts() {
	// Стили
	wp_enqueue_style( 'rendering-style', get_stylesheet_uri(), array(), _S_VERSION );
	wp_style_add_data( 'rendering-style', 'rtl', 'replace' );
	wp_enqueue_style('swiper', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css', array(), _S_VERSION);
	wp_enqueue_style('rendering-style-main', get_template_directory_uri() . '/css/style.css', array(), _S_VERSION);

	// Скрипты
	wp_enqueue_script('swiper-script', 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js', array('jquery'), _S_VERSION, true);

	$is_home_template = is_page_template( 'template-home.php' );
	$portfolio        = array();

	if ( $is_home_template ) {
		$works = new WP_Query(
			array(
				'post_type'      => 'portfolio',
				'posts_per_page' => -1,
				'orderby'        => 'menu_order',
				'order'          => 'ASC',
			)
		);
		while ( $works->have_posts() ) {
			$works->the_post();
			$main_image = function_exists( 'get_field' ) ? get_field( 'main_image' ) : false;
			$image_url  = is_array( $main_image ) && isset( $main_image['url'] ) ? $main_image['url'] : '';
			$image_alt  = is_array( $main_image ) && isset( $main_image['alt'] ) ? $main_image['alt'] : get_the_title();

			$portfolio[] = array(
				'title' => get_the_title(),
				'url'   => get_permalink(),
				'image' => $image_url,
				'alt'   => $image_alt,
			);
		}
		wp_reset_postdata();
	}

	wp_enqueue_script(
		'rendering-react-app',
		get_template_directory_uri() . '/js/react-app.js',
		array( 'wp-element', 'swiper-script' ),
		_S_VERSION,
		true
	);
	wp_enqueue_script(
		'rendering-preloader',
		get_template_directory_uri() . '/js/preloader.js',
		array(),
		_S_VERSION,
		true
	);
	wp_localize_script(
		'rendering-react-app',
		'renderingAppData',
		array(
			'themeUrl'  => get_template_directory_uri(),
			'homeUrl'   => home_url( '/' ),
			'portfolio' => $portfolio,
		)
	);

	if ( ! $is_home_template ) {
		wp_enqueue_script('rendering-script-main', get_template_directory_uri() . '/js/main.js', array('swiper-script'), _S_VERSION, true);
	}

}
add_action( 'wp_enqueue_scripts', 'rendering_scripts' );




// Это подключения шрифтов
function enqueue_google_fonts()
{

	// Preconnect для Google Fonts
	add_filter('wp_resource_hints', function ($urls, $relation_type) {
		if ('preconnect' === $relation_type) {
			$urls[] = 'https://fonts.googleapis.com';
			$urls[] = 'https://fonts.gstatic.com';
		}

		return $urls;
	}, 10, 2);

	// Подключение таблицы стилей Google Fonts
	wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap', array(), null);
}

add_action('wp_enqueue_scripts', 'enqueue_google_fonts');




function register_portfolio_cpt() {
    register_post_type('portfolio', [
        'labels' => [
            'name'          => 'Работы',
            'singular_name' => 'Работа',
            'add_new_item'  => 'Добавить работу',
        ],
        'public'       => true,
        'has_archive'  => false,
        'show_in_menu' => true,
        'menu_icon'    => 'dashicons-portfolio',
        'supports'     => ['title', 'thumbnail'],
        'rewrite'      => ['slug' => 'portfolio'],
    ]);
}
add_action('init', 'register_portfolio_cpt');

