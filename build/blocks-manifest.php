<?php
// This file is generated. Do not modify it manually.
return array(
	'wall-tally-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/wall-tally-block',
		'version' => '0.1.1',
		'title' => 'Wall Tally Block',
		'category' => 'widgets',
		'description' => 'Displays days until or days since a particular event.',
		'example' => array(
			
		),
		'attributes' => array(
			'targetDate' => array(
				'type' => 'string'
			),
			'leadingText' => array(
				'type' => 'string'
			),
			'trailingText' => array(
				'type' => 'string'
			)
		),
		'supports' => array(
			'html' => false,
			'color' => array(
				'background' => true,
				'text' => true
			),
			'typography' => array(
				'fontSize' => true
			)
		),
		'textdomain' => 'wall-tally-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScript' => 'file:./view.js'
	)
);
