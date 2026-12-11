/**
 * 产品详情页画廊
 * 主图 1:1 方图 + 附图网格；左右箭头/点附图横向平移切换；主图与附图均可点击放大（灯箱）
 */
(function () {
	'use strict';

	function init() {
		var main = document.getElementById('mainImage');
		var mainBox = document.querySelector('.pd-main');
		var thumbs = document.querySelectorAll('.pd-thumb');
		if (!mainBox) {
			return;
		}

		var items = [];
		var active = 0;

		Array.prototype.forEach.call(thumbs, function (thumb, i) {
			var img = thumb.querySelector('img');
			if (!img) {
				return;
			}

			var full = img.getAttribute('data-full') || img.src;
			var alt = img.alt;

			items.push({ thumb: thumb, full: full, alt: alt, index: i });

			if (thumb.classList.contains('active')) {
				active = i;
			}

			thumb.setAttribute('tabindex', '0');
			thumb.setAttribute('role', 'button');
		});

		// 单图兜底：没有附图时，用主图自身作为唯一可放大图片
		if (!items.length && main) {
			items.push({
				thumb: null,
				full: main.getAttribute('data-full') || main.src,
				alt: main.alt,
				index: 0
			});
		}
		if (!items.length) {
			return;
		}

		var multi = items.length > 1;
		var track = null;

		if (multi) {
			// 构建横向轨道：每一张图一个等宽 slide，靠 transform 平移
			track = document.createElement('div');
			track.className = 'pd-track';

			items.forEach(function (it) {
				var slide = document.createElement('div');
				slide.className = 'pd-slide';
				var slideImg = document.createElement('img');
				slideImg.src = it.full;
				if (it.alt) {
					slideImg.alt = it.alt;
				}
				slideImg.decoding = 'async';
				slide.appendChild(slideImg);
				track.appendChild(slide);
			});

			// 移除原始单图，放入轨道
			if (main && main.parentNode === mainBox) {
				mainBox.removeChild(main);
			}
			mainBox.insertBefore(track, mainBox.firstChild);
		}

		function render() {
			if (!track) {
				return;
			}
			track.style.transform = 'translateX(-' + (active * 100) + '%)';
			Array.prototype.forEach.call(thumbs, function (t) {
				t.classList.remove('active');
			});
			items[active].thumb.classList.add('active');
			var curImg = track.children[active].querySelector('img');
			if (main && curImg && curImg.alt) {
				main.alt = curImg.alt;
			}
		}

		function goTo(i) {
			var n = items.length;
			active = ((i % n) + n) % n;
			render();
		}

		if (multi) {
			var prev = document.createElement('button');
			prev.type = 'button';
			prev.className = 'pd-arrow pd-arrow-prev';
			prev.setAttribute('aria-label', '上一张');
			prev.innerHTML = '<span class="fa fa-chevron-left" aria-hidden="true"></span>';

			var next = document.createElement('button');
			next.type = 'button';
			next.className = 'pd-arrow pd-arrow-next';
			next.setAttribute('aria-label', '下一张');
			next.innerHTML = '<span class="fa fa-chevron-right" aria-hidden="true"></span>';

			prev.addEventListener('click', function () { goTo(active - 1); });
			next.addEventListener('click', function () { goTo(active + 1); });

			mainBox.appendChild(prev);
			mainBox.appendChild(next);

			render();
		}

		// ===== 点击图片放大（灯箱） =====
		var lb = null;
		var lbIndex = 0;

		function buildLightbox() {
			var wrap = document.createElement('div');
			wrap.className = 'pd-lightbox';
			wrap.hidden = true;
			wrap.innerHTML =
				'<div class="pd-lightbox-mask"></div>' +
				'<figure class="pd-lightbox-figure">' +
					'<button type="button" class="pd-lb-close" aria-label="关闭">&times;</button>' +
					'<button type="button" class="pd-lb-arrow pd-lb-prev" aria-label="上一张"><span class="fa fa-chevron-left"></span></button>' +
					'<img class="pd-lb-img" alt="">' +
					'<button type="button" class="pd-lb-arrow pd-lb-next" aria-label="下一张"><span class="fa fa-chevron-right"></span></button>' +
					'<figcaption class="pd-lb-count"></figcaption>' +
				'</figure>';
			document.body.appendChild(wrap);
			return wrap;
		}

		function lbImgSrc(i) {
			var slide = track ? track.children[i] : null;
			var img = slide ? slide.querySelector('img') : null;
			return img ? img.src : items[i].full;
		}

		function renderLb() {
			var img = lb.querySelector('.pd-lb-img');
			var count = lb.querySelector('.pd-lb-count');
			img.src = lbImgSrc(lbIndex);
			var it = items[lbIndex];
			img.alt = it && it.alt ? it.alt : '';
			count.textContent = (lbIndex + 1) + ' /fengwang-zipper/ ' + items.length;
		}

		function closeLb() {
			if (!lb) return;
			lb.hidden = true;
			document.body.classList.remove('pd-lb-open');
		}

		function bindLb() {
			lb.querySelector('.pd-lb-close').addEventListener('click', closeLb);
			lb.querySelector('.pd-lightbox-mask').addEventListener('click', closeLb);
			lb.querySelector('.pd-lb-prev').addEventListener('click', function (e) {
				e.stopPropagation();
				lbIndex = (lbIndex - 1 + items.length) % items.length;
				renderLb();
			});
			lb.querySelector('.pd-lb-next').addEventListener('click', function (e) {
				e.stopPropagation();
				lbIndex = (lbIndex + 1) % items.length;
				renderLb();
			});
			document.addEventListener('keydown', function (e) {
				if (!lb || lb.hidden) return;
				if (e.key === 'Escape') { closeLb(); }
				else if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + items.length) % items.length; renderLb(); }
				else if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % items.length; renderLb(); }
			});
		}

		function openLb(i) {
			if (!lb) { lb = buildLightbox(); bindLb(); }
			lbIndex = ((i % items.length) + items.length) % items.length;
			renderLb();
			lb.hidden = false;
			document.body.classList.add('pd-lb-open');
		}

		// 主图点击放大
		if (multi) {
			mainBox.addEventListener('click', function (e) {
				var img = e.target.closest('.pd-slide img');
				if (img) { openLb(active); }
			});
		} else if (main) {
			main.addEventListener('click', function () { openLb(0); });
		}

		// 附图：仅切换主图（放大由主图点击触发）
		Array.prototype.forEach.call(thumbs, function (thumb, i) {
			thumb.addEventListener('click', function () {
				goTo(i);
			});
			thumb.addEventListener('keydown', function (e) {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					goTo(i);
				}
			});
		});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
