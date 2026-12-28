// Random landing page, disabled for now:
// (function () {
//   var p = location.pathname;
//   if (!/\/(index\.html)?$/.test(p)) return;
//   if (document.referrer && new URL(document.referrer).origin === location.origin) return;
//   try { if (sessionStorage.getItem('landed')) return; sessionStorage.setItem('landed', '1'); } catch (e) {}
//   var pages = ['index.html', 'records.html', 'projects.html', 'resume.html', 'profile.html'];
//   var pick = pages[Math.floor(Math.random() * pages.length)];
//   if (pick !== 'index.html') location.replace(pick);
// })();

// Default landing page for now: opening the bare domain shows hello.
// Logline stays reachable from the menu (index.html).
(function () {
  if (!/\/$/.test(location.pathname)) return;
  if (document.referrer && new URL(document.referrer).origin === location.origin) return;
  location.replace('hello.html');
})();

(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  root.setAttribute('data-theme', saved || 'dark');

  document.addEventListener('DOMContentLoaded', function () {
    var link = document.getElementById('theme');
    if (!link) return;
    function label() {
      link.textContent = root.getAttribute('data-theme') === 'dark' ? 'light-side' : 'dark-side';
    }
    label();
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', t);
      try { localStorage.setItem('theme', t); } catch (e) {}
      label();
    });
  });
})();
