// Visitor statistics (GoatCounter, free and cookie-free).
// To switch on: create a free account at https://www.goatcounter.com, then put the site code below,
// e.g. var GOATCOUNTER_CODE = 'agentiq';  Leave it empty to keep statistics off.
var GOATCOUNTER_CODE = '';

(function(){
  if (!GOATCOUNTER_CODE) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();

// Calculator leads: the Google Apps Script web app URL (see _src/leads-apps-script.gs).
// Empty = the "email me the report" form just opens the visitor's own email app.
var LEADS_ENDPOINT = '';

// Calculator usage counter: counts each browser once, the first time someone moves a slider or picks an industry.
// The number is shown under the result only once it reaches CALC_SHOW_FROM.
var CALC_COUNTER = 'https://abacus.jasoncameron.dev';
var CALC_COUNTER_KEY = 'agentiq-site/calc-uses';
var CALC_SHOW_FROM = 50;

// Year-end offer banner on every page (the home page has its own). Disappears automatically on 1 Jan 2027 (Riyadh time).
(function(){
  if (new Date() >= new Date('2027-01-01T00:00:00+03:00')) { document.documentElement.classList.add('promo-over'); return; }
  function add(){
    if (document.querySelector('.top-promo')) return;
    var en = document.documentElement.lang === 'en';
    var a = document.createElement('a');
    a.className = 'top-promo';
    a.href = en ? '/en/#pricing' : '/#pricing';
    a.textContent = en ? 'Year-end offer: 20% off every service until 31 December →' : 'عرض نهاية السنة: خصم 20% على كل الخدمات حتى 31 ديسمبر ←';
    a.style.cssText = 'display:block;text-align:center;padding:7px 12px;font-size:14.5px;font-weight:700;color:#fff;text-decoration:none;background:linear-gradient(120deg,#00806E,#5B4BFF)';
    document.body.insertBefore(a, document.body.firstChild.nextSibling);
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();
