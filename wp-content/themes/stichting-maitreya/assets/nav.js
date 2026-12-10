// Header menu: mobile toggle + dropdown arrows for items with sub-items.
const ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

document.querySelectorAll( '.smi-nav--header' ).forEach( ( nav ) => {
	const btn = nav.querySelector( '.smi-nav__toggle' );

	const closeSubs = ( except ) => {
		nav.querySelectorAll( '.is-sub-open' ).forEach( ( li ) => {
			if ( li === except ) return;
			li.classList.remove( 'is-sub-open' );
			li.querySelector( ':scope > .smi-sub-toggle' )?.setAttribute( 'aria-expanded', 'false' );
		} );
	};

	// Arrow button next to each parent item (works for touch, mouse and keyboard).
	nav.querySelectorAll( '.menu-item-has-children' ).forEach( ( li ) => {
		const link = li.querySelector( ':scope > a' );
		const sub = li.querySelector( ':scope > .sub-menu' );
		if ( ! link || ! sub ) return;
		const toggle = document.createElement( 'button' );
		toggle.type = 'button';
		toggle.className = 'smi-sub-toggle';
		toggle.setAttribute( 'aria-expanded', 'false' );
		toggle.setAttribute( 'aria-label', `${ link.textContent.trim() } submenu` );
		toggle.innerHTML = ARROW;
		link.after( toggle );
		toggle.addEventListener( 'click', ( e ) => {
			e.stopPropagation();
			const open = ! li.classList.contains( 'is-sub-open' );
			closeSubs( li );
			li.classList.toggle( 'is-sub-open', open );
			toggle.setAttribute( 'aria-expanded', String( open ) );
		} );
	} );

	const closeAll = () => {
		nav.classList.remove( 'is-open' );
		btn?.setAttribute( 'aria-expanded', 'false' );
		closeSubs();
	};

	btn?.addEventListener( 'click', () => {
		const open = nav.classList.toggle( 'is-open' );
		btn.setAttribute( 'aria-expanded', String( open ) );
		if ( ! open ) closeSubs();
	} );

	// Tap outside closes everything (phones, iPads).
	document.addEventListener( 'click', ( e ) => {
		if ( ! nav.contains( e.target ) ) closeAll();
	} );
	document.addEventListener( 'keydown', ( e ) => {
		if ( e.key !== 'Escape' ) return;
		const wasOpen = nav.classList.contains( 'is-open' );
		closeAll();
		if ( wasOpen ) btn?.focus();
	} );
} );
