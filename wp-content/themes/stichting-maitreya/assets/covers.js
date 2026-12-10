/**
 * Magazine covers carousel (Publishing page, phones and tablets only).
 * Glides continuously to the left in an endless loop (the covers are repeated
 * once, so the loop has no visible jump). Visitors can still swipe; it pauses
 * while touched and picks up again a few seconds later. No motion with
 * "reduce motion".
 */
( function () {
	var list = document.querySelector( '.smi-covers' );
	if ( ! list || window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
		return;
	}
	var mobile = window.matchMedia( '(max-width: 781px)' );
	var SPEED = 32; // pixels per second
	var originals = Array.prototype.slice.call( list.querySelectorAll( ':scope > figure' ) );
	var clones = [];
	var pos = 0;
	var last = 0;
	var pausedUntil = 0;
	var visible = true;

	function setup() {
		if ( mobile.matches && ! clones.length ) {
			originals.forEach( function ( fig ) {
				var c = fig.cloneNode( true );
				c.setAttribute( 'aria-hidden', 'true' );
				c.classList.add( 'smi-covers__clone' );
				list.appendChild( c );
				clones.push( c );
			} );
			list.classList.add( 'is-auto' );
			pos = list.scrollLeft;
		} else if ( ! mobile.matches && clones.length ) {
			clones.forEach( function ( c ) { c.remove(); } );
			clones = [];
			list.classList.remove( 'is-auto' );
		}
	}

	// Width of one full set of covers (where the copies start).
	function loopWidth() {
		return clones.length ? clones[ 0 ].offsetLeft - originals[ 0 ].offsetLeft : 0;
	}

	function frame( now ) {
		var dt = last ? Math.min( now - last, 100 ) : 0;
		last = now;
		if ( clones.length && visible && now >= pausedUntil ) {
			pos += SPEED * dt / 1000;
			var w = loopWidth();
			if ( w && pos >= w ) {
				pos -= w;
			}
			list.scrollLeft = pos;
		} else {
			pos = list.scrollLeft; // follow the visitor's swipe
			var w2 = loopWidth();
			if ( w2 && pos >= w2 ) {
				pos -= w2;
				list.scrollLeft = pos;
			}
		}
		requestAnimationFrame( frame );
	}

	function pause() {
		pausedUntil = performance.now() + 4000;
	}
	[ 'pointerdown', 'touchstart', 'touchmove', 'wheel', 'keydown' ].forEach( function ( type ) {
		list.addEventListener( type, pause, { passive: true } );
	} );

	new IntersectionObserver( function ( entries ) {
		visible = entries[ 0 ].isIntersecting;
	} ).observe( list );

	setup();
	mobile.addEventListener( 'change', setup );
	requestAnimationFrame( frame );
} )();
