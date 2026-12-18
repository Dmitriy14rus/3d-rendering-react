<!doctype html>
<html <?php language_attributes(); ?>>

<head>
	<meta charset="<?php bloginfo('charset'); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<script>
		try {
			if (sessionStorage.getItem('rendering-preloader-seen') !== '1') {
				sessionStorage.setItem('rendering-preloader-seen', '1');
				document.documentElement.classList.add('is-loading');
			}
		} catch (error) {
			console.error('The page preloader could not access session storage.', error);
		}
	</script>

	<?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
	<?php wp_body_open(); ?>
	<div class="site-preloader" id="site-preloader" role="status" aria-label="Загрузка страницы">
		<div class="preloader-content">
			<div class="preloader-logo">3D-<span>Rendering</span></div>
			<div class="preloader-orbit" aria-hidden="true">
				<span></span>
				<span></span>
				<span></span>
			</div>
			<div class="preloader-caption">Подготавливаем визуализацию</div>
		</div>
	</div>
	<?php if ( ! is_page_template( 'template-home.php' ) ) : ?>
	<div id="rendering-scroll-root"></div>
	<header>
		<div class="container">
			<div class="header-inner">
				<div class="logo"><a href="<?= home_url(); ?>">3D-<span>Rendering</span></a></div>
				<nav class="site-nav">
					<ul>
						<li><a href="<?php echo esc_url( home_url( '/#about' ) ); ?>">О нас</a></li>
						<li><a href="<?php echo esc_url( home_url( '/#portfolio' ) ); ?>">Примеры работ</a></li>
						<li><a href="<?php echo esc_url( home_url( '/#services' ) ); ?>">Услуги</a></li>
						<li><a href="<?php echo esc_url( home_url( '/#contacts' ) ); ?>">Контакты</a></li>
					</ul>
				</nav>
				<button class="burger" id="burger" aria-label="Меню">
					<span></span><span></span><span></span>
				</button>
			</div>
		</div>
	</header>

	<!-- Мобильное меню -->
	<div class="mob-nav" id="mobNav">
		<a href="<?php echo esc_url( home_url( '/#about' ) ); ?>" class="mob-link">О нас</a>
		<a href="<?php echo esc_url( home_url( '/#portfolio' ) ); ?>" class="mob-link">Примеры работ</a>
		<a href="<?php echo esc_url( home_url( '/#services' ) ); ?>" class="mob-link">Услуги</a>
		<a href="<?php echo esc_url( home_url( '/#contacts' ) ); ?>" class="mob-link">Контакты</a>
	</div>
	<?php endif; ?>