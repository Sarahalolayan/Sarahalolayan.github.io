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
