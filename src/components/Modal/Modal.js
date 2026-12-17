import { useRef, useEffect } from 'react';

/**
 * Medical Academic Enhancements Modal
 * Accessible modal dialog for frontend use.
 * For editor, use WordPress Modal.
 * @param {Object}   root0          - Props.
 * @param {boolean}  root0.isOpen   - Whether the modal is open.
 * @param {Function} root0.onClose  - Close callback.
 * @param {string}   root0.title    - Modal title.
 * @param {Element}  root0.children - Modal content.
 */
export default function Modal( { isOpen, onClose, title, children } ) {
	const modalRef = useRef( null );

	useEffect( () => {
		if ( isOpen && modalRef.current ) {
			modalRef.current.focus();
		}
	}, [ isOpen ] );

	if ( ! isOpen ) {
		return null;
	}

	return (
		<div
			className="ma_plugin-modal"
			role="dialog"
			aria-modal="true"
			aria-label={ title }
			tabIndex={ -1 }
			ref={ modalRef }
		>
			<div className="ma_plugin-modal__content">
				<button
					onClick={ onClose }
					aria-label={ __( 'Close modal', 'ma-plugin' ) }
					className="ma_plugin-modal__close"
				>
					×
				</button>
				{ title && <h2>{ title }</h2> }
				{ children }
			</div>
		</div>
	);
}
