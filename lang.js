// Shows the page in the language asked for (?lang=uk), else the browser's language, else English.
(function () {
    var articles = Array.prototype.slice.call(document.querySelectorAll('article[lang]'));
    var available = articles.map(function (article) { return article.lang; });
    var asked = new URLSearchParams(location.search).get('lang');
    var browser = (navigator.languages || [navigator.language || 'en']).map(function (code) { return code.slice(0, 2).toLowerCase(); });
    var chosen = [asked].concat(browser).filter(function (code) { return available.indexOf(code) !== -1; })[0] || 'en';

    articles.forEach(function (article) {
        article.classList.toggle('shown', article.lang === chosen);
    });

    document.documentElement.lang = chosen;
    document.title = document.querySelector('article.shown h1').textContent + ' · BabyStory Albums';

    document.querySelectorAll('nav.languages a').forEach(function (link) {
        if (available.indexOf(link.dataset.lang) === -1) {
            link.remove();
        } else {
            link.setAttribute('aria-current', link.dataset.lang === chosen ? 'true' : 'false');
        }
    });
})();
