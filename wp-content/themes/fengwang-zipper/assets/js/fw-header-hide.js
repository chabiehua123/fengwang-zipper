/**
 * 页头滚动隐藏 /fengwang-zipper/ 重现
 * 往下滚过一段距离后，整条页头上滑移出屏幕；往回滚达到设定距离后再滑回来。
 * 阈值都在下面常量里，改数字即可，不用动逻辑。
 *
 * 距离按「累计滚动量」算：从抬头出现（或隐藏）的位置算起，
 * 而不是单次滚动事件的小幅差值，慢速滑动也能稳定触发。
 */
(function () {
	'use strict';

	// 距顶部多少 px 以内，抬头始终显示（回顶时一定在）
	var TOP_LIMIT = 80;
	// 向下累计滚过多少 px 后，隐藏抬头
	var HIDE_DELTA = 80;
	// 向上累计回滚多少 px 后，抬头重新出现（「上滑多少尺寸再出来」就是这个值）
	var SHOW_DELTA = 60;

	function init() {
		var header = document.getElementById('site-header');
		if (!header) {
			return;
		}

		var lastY = window.pageYOffset || document.documentElement.scrollTop;
		var anchorY = lastY;   // 抬头处于「显示」状态时所在的位置
		var hideY = lastY;     // 抬头最后一次隐藏（含继续下滚）时所在的位置
		var ticking = false;

		function currentY() {
			return window.pageYOffset || document.documentElement.scrollTop || 0;
		}

		function showHeader() {
			header.classList.remove('header-hidden');
		}

		function hideHeader() {
			header.classList.add('header-hidden');
		}

		function onScroll() {
			var y = currentY();
			var hidden = header.classList.contains('header-hidden');

			// 1. 贴近顶部：强制显示
			if (y <= TOP_LIMIT) {
				showHeader();
				anchorY = y;
				lastY = y;
				return;
			}

			// 2. 手机端汉堡菜单展开期间：强制显示，避免菜单被藏起来
			if (header.classList.contains('active')) {
				showHeader();
				anchorY = y;
				lastY = y;
				return;
			}

			if (!hidden) {
				// 显示态：向下累计超过 HIDE_DELTA 后隐藏
				if (y - anchorY > HIDE_DELTA) {
					hideHeader();
					hideY = y;
				}
			} else {
				// 隐藏态：继续下滚就把最低点记下；向上累计超过 SHOW_DELTA 后重现
				if (y > hideY) {
					hideY = y;
				} else if (hideY - y > SHOW_DELTA) {
					showHeader();
					anchorY = y;
				}
			}

			lastY = y;
		}

		function requestTick() {
			if (ticking) {
				return;
			}
			ticking = true;
			window.requestAnimationFrame(function () {
				onScroll();
				ticking = false;
			});
		}

		window.addEventListener('scroll', requestTick, { passive: true });

		// 窗口尺寸变化时复位位置记录，避免桌面/手机切换后误判方向
		window.addEventListener('resize', function () {
			lastY = currentY();
			anchorY = lastY;
			hideY = lastY;
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
