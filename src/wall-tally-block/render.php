<?php
/**
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

$today = new DateTimeImmutable();
$otherDate = new DateTimeImmutable($attributes['targetDate']);
$dayDifference = $otherDate->diff($today)->days;
?>
<p <?php echo get_block_wrapper_attributes(); ?>>
	<span class="leading-text">
		<?php echo esc_html($attributes['leadingText']) ?>
		<br />
	</span>
	<span class="days-row">
		<span class="days-counter"><?php echo $dayDifference; ?></span>&nbsp;
		days<br />
	</span>
	<span class="trailing-text">
		<?php echo esc_html($attributes['trailingText']) ?>
	</span>
</p>
