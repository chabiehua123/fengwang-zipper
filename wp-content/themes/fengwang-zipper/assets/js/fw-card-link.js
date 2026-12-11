/* ============================================================
 * 产品卡片整块可点击
 * 卡片里的「标题」和「查看详情」按钮本来就是链接，
 * 这里把卡片其余空白区域（图片、标签、说明文字）也接到同一个地址上。
 * ============================================================ */
(function () {
  function bind() {
    document.querySelectorAll('.product-card').forEach(function (card) {
      if (card.dataset.fwClickable === '1') return;
      var link = card.querySelector('h4 a') || card.querySelector('a.btn') || card.querySelector('a');
      if (!link) return;
      card.dataset.fwClickable = '1';
      card.style.cursor = 'pointer';
      card.setAttribute('role', 'link');
      card.setAttribute('tabindex', '0');

      card.addEventListener('click', function (e) {
        // 点在卡片内已有的链接/按钮上，交给链接自己处理
        if (e.target.closest('a, button')) return;
        // 允许拖选文字时不跳转
        var sel = window.getSelection();
        if (sel && String(sel).length > 0) return;

        if (e.metaKey || e.ctrlKey || e.shiftKey) {
          window.open(link.href, '_blank');
        } else {
          window.location.href = link.href;
        }
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.location.href = link.href;
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();
