/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, TextControl, DateTimePicker } from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { targetDate, leadingText, trailingText } = attributes;

	console.log("Today: " + new Date().toUTCString())
	console.log("Other date: " + targetDate)


	let startMoment = moment(targetDate)
	let dayDifference = Math.abs(startMoment.diff(moment(), 'days'))

	console.log("Day difference: " + dayDifference)

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'wall-tally-block') }>

					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __(
							'Leading text', 'wall-tally-block'
						)}
						value={ leadingText || '' }
						onChange = { (value) =>
							setAttributes( { leadingText: value } )
						}
					/>

					<DateTimePicker
						currentDate={ targetDate || new Date() }
						onChange={ (newDate) =>
							setAttributes( { targetDate: newDate })
						}
						is12Hour={ false }
					/>

					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __(
							'Trailing text', 'wall-tally-block'
						)}
						value={ trailingText || '' }
						onChange = { (value) =>
							setAttributes( { trailingText: value } )
						}
					/>

					<p>
						<strong>Notice:</strong> The block will always display a positive integer and the text will not automatically change if the target date changes from start to future (or vice versa.) Use with caution if you plan to use it for countdowns.
					</p>

				</PanelBody>

			</InspectorControls>
			<p { ...useBlockProps() }>
				<span class="leading-text">{ leadingText }</span>
				<br />
				<span class="days-row">
					<span class="days-counter">{ dayDifference }</span>
					&nbsp;days
				</span>
				<br />
				<span class="trailing-text">{ trailingText }</span>
			</p>
		</>
	);
}
