/**
 * Medical Academic Enhancements Divider
 * Accessible divider for WordPress blocks and frontend.
 * @param {Object} root0       - Props.
 * @param {string} root0.label - Divider label.
 */
export default function Divider( { label } ) {
	return <hr className="ma_plugin-divider" aria-label={ label } />;
}
