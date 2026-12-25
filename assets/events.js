/* Draws upcoming events from events-config.js into every [data-events] block.
   The "no events" message is already in the HTML, so it also works without JavaScript. */
(function () {
  'use strict';
  var ZONE = 'America/Detroit';

  function part(date, options) {
    options.timeZone = ZONE;
    return new Intl.DateTimeFormat('en-US', options).format(date);
  }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  var now = Date.now();
  var upcoming = (window.PAWS_EVENTS || []).map(function (e) {
    return { data: e, start: new Date(e.start), end: new Date(e.end || e.start) };
  }).filter(function (e) {
    if (isNaN(e.start) || isNaN(e.end)) {
      console.warn('Event skipped, check its start and end dates:', e.data.title);
      return false;
    }
    return e.data.status === 'confirmed' && e.end.getTime() > now;
  }).sort(function (a, b) { return a.start - b.start; });

  function row(e) {
    var li = el('li', 'event');

    var date = el('time', 'event__date', part(e.start, { month: 'short' }));
    date.dateTime = e.data.start;
    date.appendChild(el('b', '', part(e.start, { day: 'numeric' })));
    date.appendChild(document.createTextNode(part(e.start, { weekday: 'short' })));
    li.appendChild(date);

    var body = el('div');
    body.appendChild(el('h3', '', e.data.title));
    var clock = { hour: 'numeric', minute: '2-digit' };
    var when = part(e.start, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) +
      ', ' + part(e.start, clock) + ' to ' + part(e.end, clock);
    body.appendChild(el('p', 'event__meta', when));
    if (e.data.place) body.appendChild(el('p', 'event__meta', e.data.place));
    if (e.data.details) body.appendChild(el('p', 'event__meta', e.data.details));
    li.appendChild(body);

    if (/^https:\/\//.test(e.data.register || '')) {
      var link = el('a', 'action', 'Register');
      link.href = e.data.register;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', 'Register for ' + e.data.title + ' (opens in new tab)');
      li.appendChild(link);
    }
    return li;
  }

  document.querySelectorAll('[data-events]').forEach(function (block) {
    if (!upcoming.length) return;
    var limit = parseInt(block.getAttribute('data-events'), 10) || upcoming.length;
    var list = el('ul', 'event-list');
    upcoming.slice(0, limit).forEach(function (e) { list.appendChild(row(e)); });
    block.replaceChildren(list);
  });
})();
