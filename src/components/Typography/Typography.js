/**
 * Medical Academic Enhancements Typography helpers
 * Utility components for headings, text, etc.
 * @param {Object}  root0          - Props.
 * @param {number}  root0.level    - Heading level.
 * @param {Element} root0.children - Heading content.
 */
export function Heading( { level = 2, children, ...props } ) {
	const Tag = `h${ level }`;
	return (
		<Tag className={ `ma_plugin-heading` } { ...props }>
			{ children }
		</Tag>
	);
}

export function Text( { children, ...props } ) {
	return (
		<span className="ma_plugin-text" { ...props }>
			{ children }
		</span>
	);
}
