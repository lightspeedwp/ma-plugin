import { useRef, useEffect } from 'react';

/**
 * Medical Academic Enhancements Dialog/Sheet/Drawer
 * Accessible modal/dialog for frontend use.
 * For editor, use WordPress Modal.
 * @param {Object}   root0          - Props.
 * @param {boolean}  root0.isOpen   - Whether the dialog is open.
 * @param {Function} root0.onClose  - Close callback.
 * @param {string}   root0.title    - Dialog title.
 * @param {Element}  root0.children - Dialog content.
 */
export default function Dialog( { isOpen, onClose, title, children } ) {
	const dialogRef = useRef( null );

	useEffect( () => {
		if ( isOpen && dialogRef.current ) {
			dialogRef.current.focus();
		}
	}, [ isOpen ] );

	if ( ! isOpen ) {
		return null;
	}

	return (
		<div
			className="ma_plugin-dialog"
			role="dialog"
			aria-modal="true"
			aria-label={ title }
			tabIndex={ -1 }
			ref={ dialogRef }
		>
			<div className="ma_plugin-dialog__content">
				<button
					onClick={ onClose }
					aria-label={ __( 'Close dialog', 'ma-plugin' ) }
					className="ma_plugin-dialog__close"
				>
					×
				</button>
				{ title && <h2>{ title }</h2> }
				{ children }
			</div>
		</div>
	);
}
