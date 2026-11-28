/* Pagination only: the posts above are plain HTML. This script just shows 9 per page. */
(function () {
  var PER_PAGE = 9;
  var items = Array.prototype.slice.call(document.querySelectorAll('#postGrid > .post'));
  var pager = document.getElementById('pager');
  var info = document.getElementById('pageInfo');
  var pages = Math.ceil(items.length / PER_PAGE);
//   document.getElementById('yr').textContent = new Date().getFullYear();
  if (pages < 2) return;

  function current() {
    var m = location.hash.match(/^#page-(\d+)$/);
    var n = m ? parseInt(m[1], 10) : 1;
    return Math.min(Math.max(n, 1), pages);
  }
  function link(label, page, disabled, active, aria) {
    return '<li class="page-item' + (disabled ? ' disabled' : '') + (active ? ' active' : '') + '">' +
      '<a class="page-link" href="#page-' + page + '"' +
      (aria ? ' aria-label="' + aria + '"' : '') + (active ? ' aria-current="page"' : '') +
      (disabled ? ' tabindex="-1" aria-disabled="true"' : '') + '>' + label + '</a></li>';
  }
  function render(scroll) {
    var p = current(), start = (p - 1) * PER_PAGE, end = Math.min(start + PER_PAGE, items.length);
    items.forEach(function (el, i) { el.classList.toggle('d-none', i < start || i >= end); });
    var html = link('<i class="bi bi-chevron-left"></i>', p - 1, p === 1, false, 'Previous page');
    for (var i = 1; i <= pages; i++) html += link(i, i, false, i === p, 'Page ' + i);
    html += link('<i class="bi bi-chevron-right"></i>', p + 1, p === pages, false, 'Next page');
    pager.innerHTML = html;
    info.textContent = 'Showing ' + (start + 1) + '\u2013' + end + ' of ' + items.length + ' articles';
    if (scroll) document.getElementById('posts').scrollIntoView({ behavior: 'smooth' });
  }
  pager.addEventListener('click', function (e) {
    var a = e.target.closest('a.page-link');
    if (a && a.parentNode.classList.contains('disabled')) e.preventDefault();
  });
  window.addEventListener('hashchange', function () { render(true); });
  render(false);
})();