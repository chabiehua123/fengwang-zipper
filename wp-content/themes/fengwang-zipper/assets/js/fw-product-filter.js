/* 产品中心总览页：按大类目筛选产品卡片 */
(function () {
	'use strict';
	var tabs = document.querySelectorAll('.fw-pl-tab');
	var items = document.querySelectorAll('.fw-pl-item');
	if (!tabs.length || !items.length) return;

	function apply(cat) {
		items.forEach(function (el) {
			var on = (cat === 'all' || el.getAttribute('data-cat') === cat);
			el.classList.toggle('is-hide', !on);
		});
	}

	tabs.forEach(function (tab) {
		tab.addEventListener('click', function () {
			tabs.forEach(function (t) { t.classList.remove('is-on'); });
			tab.classList.add('is-on');
			apply(tab.getAttribute('data-cat'));
		});
	});
})();
