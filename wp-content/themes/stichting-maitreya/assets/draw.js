// "Getekende rand" (drawn outline): draws a green line around any block that has
// the block style is-style-drawn-outline, the first time it scrolls into view.
// Editors add it from the block's Styles panel; no code needed.
( () => {
	const root = document.documentElement;
	root.classList.add( 'smi-js' );

	// Scroll-linked reveal for the red mandala on the home page (--smi-reveal 0 → 1).
	const about = document.querySelector( '.smi-about' );
	if ( about ) {
		if ( matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
			about.style.setProperty( '--smi-reveal', '1' );
		} else {
			let ticking = false;
			const update = () => {
				ticking = false;
				const r = about.getBoundingClientRect();
				const vh = window.innerHeight;
				// 0 when the section's top is a little way onto the screen,
				// 1 when its middle reaches a third of the way down: a long, gentle reveal.
				const start = vh * 0.9;
				const end = vh * 0.33 - r.height / 2;
				const p = Math.min( 1, Math.max( 0, ( start - r.top ) / ( start - end ) ) );
				about.style.setProperty( '--smi-reveal', p.toFixed( 3 ) );
				// Once fully revealed, the mandalas keep turning very slowly (CSS).
				if ( p >= 1 ) {
					about.classList.add( 'is-revealed' );
				}
			};
			const onScroll = () => {
				if ( ! ticking ) {
					ticking = true;
					requestAnimationFrame( update );
				}
			};
			addEventListener( 'scroll', onScroll, { passive: true } );
			addEventListener( 'resize', onScroll );
			update();
		}
	}

	const boxes = document.querySelectorAll( '.is-style-drawn-outline, .smi-reveal' );
	if ( ! boxes.length ) return;

	const NS = 'http://www.w3.org/2000/svg';
	document.querySelectorAll( '.is-style-drawn-outline' ).forEach( ( box ) => {
		const svg = document.createElementNS( NS, 'svg' );
		svg.setAttribute( 'class', 'smi-outline' );
		svg.setAttribute( 'aria-hidden', 'true' );
		const rect = document.createElementNS( NS, 'rect' );
		// Stroke sits on the edge; the svg has overflow:visible so nothing is clipped.
		rect.setAttribute( 'width', '100%' );
		rect.setAttribute( 'height', '100%' );
		rect.setAttribute( 'rx', '18' ); // box radius + offset, so the curves run parallel
		rect.setAttribute( 'pathLength', '1' );
		svg.appendChild( rect );
		box.appendChild( svg );
		// Shadow that sits around the green line (fades in once the line is drawn).
		const shadow = document.createElement( 'span' );
		shadow.className = 'smi-outline-shadow';
		shadow.setAttribute( 'aria-hidden', 'true' );
		box.prepend( shadow );
	} );

	// Stagger boxes that sit side by side (e.g. a row of cards).
	document.querySelectorAll( '.is-layout-grid, .wp-block-columns' ).forEach( ( row ) => {
		[ ...row.children ].forEach( ( child, i ) => child.style.setProperty( '--smi-delay', `${ i * 140 }ms` ) );
	} );

	// Once the line has finished drawing, switch to a plain solid stroke so the
	// dash start/end can't leave a hairline gap at the corner.
	document.querySelectorAll( '.smi-outline rect' ).forEach( ( r ) =>
		r.addEventListener( 'transitionend', () => r.closest( '.is-style-drawn-outline' ).classList.add( 'is-done' ), { once: true } )
	);
	const show = ( el ) => {
		el.classList.add( 'is-drawn' );
		if ( matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) el.classList.add( 'is-done' );
	};
	if ( ! ( 'IntersectionObserver' in window ) || matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
		boxes.forEach( show );
		return;
	}
	const io = new IntersectionObserver(
		( entries ) => entries.forEach( ( e ) => {
			if ( e.isIntersecting ) {
				show( e.target );
				io.unobserve( e.target );
			}
		} ),
		{ threshold: 0.2 }
	);
	boxes.forEach( ( b ) => io.observe( b ) );
} )();
