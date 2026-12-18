<?php get_header(); ?>

<section class="work-single">
    <div class="container">
        <h1><?= esc_html( get_the_title() ) ?></h1>

        <?php
        $gallery    = get_field('work_gallery');
        ?>

        <?php if ($gallery): ?>
            <div class="work-gallery">
                <?php foreach ($gallery as $image): ?>
                    <a href="<?= esc_url($image['url']) ?>">
                        <img
                            src="<?= esc_url($image['sizes']['medium']) ?>"
                            alt="<?= esc_attr($image['alt']) ?>">
                    </a>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>

    </div>
</section>

<!-- Lightbox Modal -->
<div id="lightbox-modal" class="lightbox-modal">
    <span id="lightbox-close" class="lightbox-close">&times;</span>
    <button id="lightbox-prev" class="lightbox-prev">&#10094;</button>
    <button id="lightbox-next" class="lightbox-next">&#10095;</button>
    <img id="lightbox-img" class="lightbox-img" src="" alt="">
</div>

<section id="portfolio">
    <div class="container">
        <h2 class="sec-title">Галерея работ</h2>
        <div class="swiper-outer">
            <div class="swiper portfolioSwiper">
                <div class="swiper-wrapper">
                    <?php
                    $works = new WP_Query([
                        'post_type'      => 'portfolio',
                        'posts_per_page' => -1,
                        'orderby'        => 'menu_order',
                        'order'          => 'ASC',
                    ]);
                    ?>
                    <?php while ($works->have_posts()) : $works->the_post();
                        $main_image = get_field('main_image');
                    ?>
                        <div class="swiper-slide">
                            <div class="slide-inner">
                                <?php if ($main_image): ?>
                                    <img src="<?= esc_url($main_image['url']) ?>" alt="<?= esc_attr($main_image['alt']) ?>">
                                <?php endif; ?>
                                <div class="slide-cap"><?= get_the_title() ?></div>
                                <a href="<?= esc_url( get_permalink() ) ?>" class="btn-view">Смотреть</a>
                            </div>
                        </div>
                    <?php endwhile;
                    wp_reset_postdata(); ?>
                </div>
            </div>
            <!-- Кнопки навигации -->
            <div class="swiper-nav-mobile">
                <div class="swiper-button-prev"></div>
                <div class="swiper-button-next"></div>
            </div>
        </div>
    </div>
</section>

<section id="services">
    <div class="container">
        <h2 class="sec-title">Услуги</h2>
        <div class="srv-grid">
            <div class="srv-card srv-card--reveal">
                <img class="srv-icon" src="<?php echo get_template_directory_uri() ?>/img/icon/icons8-монитор-64.png" alt="">
                <div class="srv-name">3D-визуализация интерьера</div>
                <div class="srv-price">400 &#8381;/кв.м</div>
            </div>
            <div class="srv-card srv-card--reveal">
                <img class="srv-icon" src="<?php echo get_template_directory_uri() ?>/img/icon/icons8-палитра-64.png" alt="">
                <div class="srv-name">3D-визуализация частично (подбор цветов и текстур)</div>
                <div class="srv-price">200 &#8381;/кв.м</div>
            </div>
            <div class="srv-card srv-card--reveal">
                <img class="srv-icon" src="<?php echo get_template_directory_uri() ?>/img/icon/icons8-линейка-64.png" alt="">
                <div class="srv-name">Выезд на замеры</div>
                <div class="srv-price">3 000 &#8381;</div>
            </div>
            <div class="srv-card srv-card--reveal">
                <img class="srv-icon" src="<?php echo get_template_directory_uri() ?>/img/icon/icons8-тележка-64.png" alt="">
                <div class="srv-name">Выезд в магазин для помощи в подборе материала</div>
                <div class="srv-price">3 000 &#8381;</div>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>