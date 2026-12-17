/**
 * Medical Academic Enhancements VisuallyHidden
 * Utility for visually hiding content but keeping it accessible to screen readers.
 * @param {Object}  root0          - Props.
 * @param {Element} root0.children - Content to hide visually.
 */
export default function VisuallyHidden( { children, ...props } ) {
	return (
		<span
			className="ma_plugin-visually-hidden"
			style={ {
				border: 0,
				clip: 'rect(0 0 0 0)',
				clipPath: 'inset(50%)',
				height: '1px',
				margin: '-1px',
				overflow: 'hidden',
				padding: 0,
				position: 'absolute',
				whiteSpace: 'nowrap',
				width: '1px',
			} }
			{ ...props }
		>
			{ children }
		</span>
	);
}
