(function () {
    var preloader = document.getElementById('site-preloader');
    if (!preloader || !document.documentElement.classList.contains('is-loading')) {
        if (preloader) {
            preloader.remove();
        }
        return;
    }

    var dismissed = false;
    var startedAt = Date.now();

    function dismissPreloader() {
        if (dismissed) {
            return;
        }

        dismissed = true;
        var minimumDisplayTime = 500;
        var delay = Math.max(0, minimumDisplayTime - (Date.now() - startedAt));

        window.setTimeout(function () {
            preloader.classList.add('is-hidden');
            window.setTimeout(function () {
                document.documentElement.classList.remove('is-loading');
                preloader.remove();
            }, 500);
        }, delay);
    }

    window.addEventListener('load', dismissPreloader, { once: true });
    window.setTimeout(dismissPreloader, 4000);

    if (document.readyState === 'complete') {
        dismissPreloader();
    }
}());
