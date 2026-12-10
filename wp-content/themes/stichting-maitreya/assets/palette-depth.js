/**
 * Green palette only: the main green deepens as you go down the page.
 *
 * Every element that uses the theme's main color reads it from
 * --wp--preset--color--primary. This script gives each section (and each block
 * inside it) its own value of that variable, mixed from a light green at the
 * top of the page to a deep green at the bottom, by where the block sits. So a
 * heading near the top is light green and a button near the footer is deep
 * green, with no change to the content. Without JS, everything keeps the
 * single green from palette-green.css.
 */
(function () {
	var TOP = [0x18, 0x9F, 0x82];    // brand green
	var BOTTOM = [0x0A, 0x4F, 0x41]; // deep green, as on the footer

	function mix(t) {
		var c = TOP.map(function (a, i) { return Math.round(a + (BOTTOM[i] - a) * t); });
		return 'rgb(' + c.join(',') + ')';
	}

	// Every element in the page body gets its own shade, so consecutive green
	// things (a title, a button, a card tint) visibly step darker, instead of a
	// whole section sharing one shade.
	function targets() {
		var main = document.querySelector('main');
		if (!main) return [];
		var list = [document.querySelector('header')].concat(Array.prototype.slice.call(main.querySelectorAll('*')));
		return list.filter(Boolean);
	}

	function paint() {
		var height = document.documentElement.scrollHeight;
		if (!height) return;
		var els = targets();
		// Measure everything first, then write, so the browser lays out once.
		var shades = els.map(function (el) {
			var r = el.getBoundingClientRect();
			var middle = r.top + window.scrollY + r.height / 2;
			return mix(Math.min(1, Math.max(0, middle / height)));
		});
		els.forEach(function (el, i) {
			el.style.setProperty('--wp--preset--color--primary', shades[i]);
			// style.css also reads the main color through --smi-red, which is
			// resolved once at the root, so it has to be set here as well.
			el.style.setProperty('--smi-red', shades[i]);
		});
		// The footer always ends the scale, however short the page is.
		var footer = document.querySelector('.smi-footer');
		if (footer) {
			footer.style.setProperty('--wp--preset--color--primary', mix(1));
			footer.style.setProperty('--smi-red', mix(1));
		}
	}

	var queued = false;
	function schedule() {
		if (queued) return;
		queued = true;
		requestAnimationFrame(function () { queued = false; paint(); });
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', paint);
	} else {
		paint();
	}
	window.addEventListener('load', paint);
	window.addEventListener('resize', schedule);
	if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint);
})();
