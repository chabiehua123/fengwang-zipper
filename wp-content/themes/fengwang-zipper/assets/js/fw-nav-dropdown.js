/**
 * 导航「产品中心」下拉
 * 桌面端：鼠标悬停自动滑下（样式在 style.css 里，无需 JS）
 * 手机端：点一下父项展开子类目，再点一下收起
 */
(function () {
	'use strict';

	var MOBILE_QUERY = '(max-width: 991.98px)';

	function init() {
		var toggle = document.getElementById('fw-products-menu');
		if (!toggle) {
			return;
		}

		var item = toggle.closest ? toggle.closest('.nav-item.dropdown') : null;
		if (!item) {
			return;
		}

		var isMobile = function () {
			return window.matchMedia(MOBILE_QUERY).matches;
		};

		toggle.addEventListener('click', function (event) {
			// 桌面端不吃点击：直接进产品页，展开交给悬停
			if (!isMobile()) {
				return;
			}

			// 手机端：父项点击只负责展开/收起，不跳页
			if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) {
				return; // 允许用户主动开新窗口
			}

			event.preventDefault();
			var open = item.classList.toggle('fw-dd-open');
			toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		});

		// 点菜单之外的区域，收起
		document.addEventListener('click', function (event) {
			if (!item.classList.contains('fw-dd-open')) {
				return;
			}
			if (!item.contains(event.target)) {
				item.classList.remove('fw-dd-open');
				toggle.setAttribute('aria-expanded', 'false');
			}
		});

		// 窗口尺寸变化时把状态复位，避免桌面/手机切换后菜单卡在展开态
		window.addEventListener('resize', function () {
			if (!isMobile()) {
				item.classList.remove('fw-dd-open');
				toggle.setAttribute('aria-expanded', 'false');
			}
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
