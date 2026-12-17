/**
 * Medical Academic Enhancements LoadingSpinner
 * Accessible loading spinner for WordPress blocks and frontend.
 * @param {Object} root0       - Props.
 * @param {string} root0.label - Loading label.
 */
export default function LoadingSpinner( {
	label = __( 'Loading…', 'ma-plugin' ),
} ) {
	return (
		<div
			className="ma_plugin-loading-spinner"
			role="status"
			aria-live="polite"
		>
			<span className="ma_plugin-spinner" aria-hidden="true">
				⏳
			</span>
			<span className="ma_plugin-loading-label">{ label }</span>
		</div>
	);
}
