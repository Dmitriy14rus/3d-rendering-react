<?php if ( ! is_page_template( 'template-home.php' ) ) : ?>
<footer id="contacts">
    <div class="container">
        <h2 class="sec-title">Контакты</h2>
        <div class="contacts-grid">

            <!-- Колонка: Связь -->
            <div class="contacts-col">
                <div class="col-title">Связь</div>
                <a href="tel:+79526366655">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path
                            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 13.5 19.79 19.79 0 0 1 1 4.82 2 2 0 0 1 2.96 2.6h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.09 10.1a16 16 0 0 0 6.29 6.29l1.36-1.36a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.74 2.14z" />
                    </svg>
                    +7 (952) 636-66-55
                </a>
                <a href="mailto:badmaeva.94@inbox.ru">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    badmaeva.94@inbox.ru
                </a>
            </div>

            <!-- Колонка: Соцсети -->
            <div class="contacts-col">
                <div class="col-title">Соцсети</div>
                <div class="socials">

                    <a href="https://max.ru/u/f9LHodD0cOKU_GPCLH0MM6iQI7AF9PfgwPhVlEkA2jKNxFmILISTaYF2ZS8" target="_blank" rel="noopener" class="soc-link" title="Макс (MAX)" aria-label="Макс (MAX)">
                        <img src="<?php echo get_template_directory_uri() ?>/img/icon/MAX-24x24.png" alt="MAX">
                    </a>

                </div>
            </div>

        </div>
        <div class="footer-copy">2026 3D-визуализация. Все права защищены. ИНН: 850200789435</div>
    </div>
</footer>
<?php endif; ?>

<?php wp_footer(); ?>

</body>

</html>