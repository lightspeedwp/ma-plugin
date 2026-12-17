/**
 * Medical Academic Enhancements Logo
 * Accessible logo component for WordPress blocks and frontend.
 * @param {Object} root0     - Props.
 * @param {string} root0.src - Logo image URL.
 * @param {string} root0.alt - Alternative text.
 */
export default function Logo( {
	src,
	alt = __( 'Logo', 'ma-plugin' ),
	...props
} ) {
	return (
		<img src={ src } alt={ alt } className="ma_plugin-logo" { ...props } />
	);
}
