/* Analytics is strictly opt-in; nothing is sent to Google on rejection. */
(function () {
  'use strict';
  // Release gate: keep false until GA stream enhanced measurement is disabled and verified.
  var RELEASE_READY = false;
  if (!RELEASE_READY) return;
  var KEY = 'geo_analytics_consent';
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (_) {}
  var banner = document.createElement('section');
  banner.className = 'analytics-banner';
  banner.setAttribute('aria-label', 'Analytics privacy choices');
  banner.innerHTML = '<strong>Optional analytics</strong><p>With your permission, Google Analytics measures visits and WhatsApp clicks. Google receives device and usage information. Rejecting does not affect the website. <a href="privacy.html#analytics">Privacy policy</a></p><div><button type="button" data-analytics-accept>Accept analytics</button><button type="button" data-analytics-reject>Reject analytics</button></div>';
  banner.hidden = choice === 'accepted' || choice === 'rejected';
  document.body.appendChild(banner);
  var ID = 'G-MP9DW09VW5';
  var pages = {'/': ['/', 'Home'], '/index.html': ['/', 'Home'], '/about.html': ['/about.html', 'About'], '/packages.html': ['/packages.html', 'Packages'], '/online-class.html': ['/online-class.html', 'Online Class'], '/contact.html': ['/contact.html', 'Contact'], '/privacy.html': ['/privacy.html', 'Privacy Policy']};
  var page = pages[window.location.pathname] || ['/', 'Home'];
  var safe = {page_location: 'https://geoaisolution.com.my' + page[0], page_title: page[1], page_referrer: ''};
  var started = false;
  function start() {
    if (started) return;
    started = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('set', safe);
    window.gtag('js', new Date());
    window.gtag('config', ID, {send_page_view: false, page_location: safe.page_location, page_title: safe.page_title, page_referrer: '', allow_google_signals: false, allow_ad_personalization_signals: false, restricted_data_processing: true});
    window.gtag('event', 'page_view', safe);
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(script);
  }
  window.geoAnalyticsWhatsApp = function () {
    if (choice === 'accepted' && started && !window['ga-disable-' + ID]) window.gtag('event', 'whatsapp_click', safe);
  };
  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest && event.target.closest('a[href]');
    if (!target) return;
    try {
      var url = new URL(target.href);
      if (url.hostname.toLowerCase() === 'wa.me' || url.hostname.toLowerCase() === 'api.whatsapp.com') window.geoAnalyticsWhatsApp();
    } catch (_) {}
  }, true);
  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest && event.target.closest('[data-analytics-settings]');
    if (!link) return;
    event.preventDefault();
    banner.hidden = false;
    banner.querySelector('[data-analytics-accept]').focus();
  });
  banner.querySelector('[data-analytics-accept]').addEventListener('click', function () {
    choice = 'accepted';
    try { localStorage.setItem(KEY, choice); } catch (_) {}
    banner.hidden = true;
    start();
    window['ga-disable-' + ID] = false;
  });
  if (choice === 'accepted') start();
  window.addEventListener('storage', function (event) {
    if ((event.key === KEY || event.key === null) && event.newValue !== 'accepted' && choice === 'accepted') {
      choice = 'rejected';
      window['ga-disable-' + ID] = true;
      window.location.reload();
    }
  });
  banner.querySelector('[data-analytics-reject]').addEventListener('click', function () {
    choice = 'rejected';
    window['ga-disable-' + ID] = true;
    try { localStorage.setItem(KEY, choice); } catch (_) {}
    banner.hidden = true;
    // Remove this site's GA cookies when possible; previously transmitted data remains.
    document.cookie.split(';').forEach(function (item) {
      var name = item.trim().split('=')[0];
      if (!/^_ga(?:_|$)/.test(name)) return;
      var parts = window.location.hostname.split('.');
      document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
      while (parts.length > 1) {
        document.cookie = name + '=; Max-Age=0; path=/; domain=.' + parts.join('.') + '; SameSite=Lax';
        parts.shift();
      }
    });
  });
})();
