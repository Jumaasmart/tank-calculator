/*
 * Privacy-friendly analytics (optional).
 *
 * Fill in ONE of the values below, then publish. Leave both empty to disable.
 *   goatcounter:     your GoatCounter code, e.g. 'tankcalc'  -> https://tankcalc.goatcounter.com/count
 *   plausibleDomain: your Plausible domain, e.g. 'my-site.com'
 *
 * Nothing is sent from localhost or from inside the native iOS/Android apps.
 */
window.TANKCALC_ANALYTICS = {
  goatcounter: '',
  plausibleDomain: ''
};

(function () {
  var cfg = window.TANKCALC_ANALYTICS || {};
  if (!cfg.goatcounter && !cfg.plausibleDomain) return;
  if (location.protocol !== 'https:') return;
  if (/^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/.test(location.hostname)) return;

  if (cfg.goatcounter) {
    var gc = document.createElement('script');
    gc.async = true;
    gc.setAttribute('data-goatcounter', 'https://' + cfg.goatcounter + '.goatcounter.com/count');
    gc.src = 'https://gc.zgo.at/count.js';
    document.head.appendChild(gc);
  }

  if (cfg.plausibleDomain) {
    var pl = document.createElement('script');
    pl.defer = true;
    pl.setAttribute('data-domain', cfg.plausibleDomain);
    pl.src = 'https://plausible.io/js/script.js';
    document.head.appendChild(pl);
  }
})();
