/**
 * Button hover: a green line traces around the button while the button slowly
 * grows to fill it. Moving away undraws the line and shrinks the button again,
 * from wherever it got to. Only for block buttons (not the menu or text links).
 * The animation itself is CSS (style.css, "Button hover trace"); this script
 * only adds the line and tells the CSS the button's own colour.
 */
( function () {
	var NS = 'http://www.w3.org/2000/svg';
	document.querySelectorAll( '.wp-block-button' ).forEach( function ( wrap ) {
		var link = wrap.querySelector( '.wp-block-button__link' );
		if ( ! link || wrap.querySelector( '.smi-btn-trace' ) ) {
			return;
		}
		// The colour the button grows with: its background, or its border for outline buttons.
		var cs = getComputedStyle( link );
		var bg = cs.backgroundColor;
		if ( ! bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)' ) {
			bg = cs.borderTopColor;
		}
		link.style.setProperty( '--smi-btn-bg', bg );

		var svg = document.createElementNS( NS, 'svg' );
		svg.setAttribute( 'class', 'smi-btn-trace' );
		svg.setAttribute( 'aria-hidden', 'true' );
		var rect = document.createElementNS( NS, 'rect' );
		rect.setAttribute( 'width', '100%' );
		rect.setAttribute( 'height', '100%' );
		rect.setAttribute( 'rx', '9' ); // button radius (4px) + gap (5px), so the corners run parallel
		rect.setAttribute( 'pathLength', '1' );
		svg.appendChild( rect );
		wrap.appendChild( svg );
		wrap.classList.add( 'has-trace' );
	} );
} )();
