/* ==========================================================================
   MukhoshGram — shared in-app order notifications
   Polls the backend for new buyer orders and renders a bell + panel.
   Requires auth.js and the i18n scripts to be loaded first.
   ========================================================================== */

(function () {
  var POLL_MS = 12000;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtTime(iso) {
    try {
      return new Date(iso).toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: 'numeric',
        minute: '2-digit'
      });
    } catch (_) {
      return '';
    }
  }

  window.initNotifications = function (options) {
    options = options || {};
    var badge = document.getElementById('notifBadge');
    var list = document.getElementById('notifList');
    var panel = document.getElementById('notifPanel');
    var button = document.getElementById('notifBtn');
    if (!badge || !list || !panel || !button) return;

    var notes = [];
    var lastIds = null;

    function render() {
      var unread = notes.filter(function (n) { return !n.read; }).length;
      badge.textContent = unread > 9 ? '9+' : String(unread);
      badge.style.display = unread ? 'inline-flex' : 'none';

      if (!notes.length) {
        list.innerHTML = '<p class="notif-empty">' + esc(t('noNotifications')) + '</p>';
        return;
      }
      list.innerHTML = notes
        .slice(0, 12)
        .map(function (n) {
          return (
            '<div class="notif-item' + (n.read ? '' : ' is-unread') + '" data-notif-id="' + esc(n.id) + '">' +
            '<div class="notif-item__title">' + esc(t('notifNewOrder')) + '</div>' +
            '<div class="notif-item__body">' +
            esc(n.buyerName) + ' · ' + esc(n.itemSummary) + ' · ₹' + Number(n.total || 0).toLocaleString('en-IN') +
            '</div>' +
            '<div class="notif-item__meta">' + esc(n.orderId) + ' · ' + esc(fmtTime(n.createdAt)) + '</div>' +
            '</div>'
          );
        })
        .join('');
    }

    async function load(initial) {
      try {
        var data = await MM.api('/api/notifications');
        notes = data.notifications || [];
        var ids = notes.map(function (n) { return n.id; }).join(',');
        if (!initial && lastIds !== null && ids !== lastIds && typeof options.onNew === 'function') {
          options.onNew(notes[0]);
        }
        lastIds = ids;
        render();
      } catch (_) {
        /* not signed in or API unavailable */
      }
    }

    button.addEventListener('click', function () {
      var show = panel.style.display === 'none';
      panel.style.display = show ? 'block' : 'none';
      if (show) load(true);
    });

    var readAll = document.getElementById('notifReadAll');
    if (readAll) {
      readAll.addEventListener('click', async function () {
        try {
          await MM.api('/api/notifications/read', { method: 'POST', body: { all: true } });
          await load(true);
        } catch (_) {}
      });
    }

    list.addEventListener('click', async function (e) {
      var item = e.target.closest ? e.target.closest('[data-notif-id]') : null;
      if (!item) return;
      var id = item.getAttribute('data-notif-id');
      try {
        await MM.api('/api/notifications/read', { method: 'POST', body: { id: id } });
      } catch (_) {}
      await load(true);
      if (typeof options.onOpen === 'function') {
        var note = notes.filter(function (n) { return n.id === id; })[0];
        if (note) options.onOpen(note);
      }
    });

    document.addEventListener('click', function (e) {
      if (!panel.contains(e.target) && e.target !== button && !button.contains(e.target)) {
        panel.style.display = 'none';
      }
    });

    load(true);
    setInterval(function () { load(false); }, POLL_MS);
  };
})();
