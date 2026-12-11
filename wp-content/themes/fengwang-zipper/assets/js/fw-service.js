/* 首页服务卡片：悬停出图 + 图片随鼠标轻微视差，移出回中 */
(function () {
  function initServiceCards() {
    var wrap = document.querySelector('#features .fw-svc');
    if (!wrap) return;
    var cards = wrap.querySelectorAll('.svc-card');
    Array.prototype.forEach.call(cards, function (card) {
      var img = card.querySelector('.svc-media img');

      card.addEventListener('mouseenter', function () {
        card.classList.add('is-hover');
      });
      card.addEventListener('mouseleave', function () {
        card.classList.remove('is-hover');
        if (img) img.style.transform = 'translate(0,0) scale(1.08)';
      });

      if (!img) return;
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) /fengwang-zipper/ r.width - 0.5;
        var y = (e.clientY - r.top) /fengwang-zipper/ r.height - 0.5;
        img.style.transform = 'translate(' + (x * -16) + 'px,' + (y * -16) + 'px) scale(1.08)';
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServiceCards);
  } else {
    initServiceCards();
  }
})();
