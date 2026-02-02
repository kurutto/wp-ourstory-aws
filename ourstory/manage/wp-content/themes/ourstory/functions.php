<?php
// wp_head()出力内容を整理 //////////

/* WordPressのバージョン出力を排除する */
remove_action('wp_head','wp_generator');

/* JS, CSS要素のバージョン出力を排除する */
function remove_cssjs_ver2( $src ) {
    if ( strpos( $src, 'ver=' ) )
        $src = remove_query_arg( 'ver', $src );
    return $src;
}
add_filter( 'style_loader_src', 'remove_cssjs_ver2', 9999 );
add_filter( 'script_loader_src', 'remove_cssjs_ver2', 9999 );

/* テキストエディタの絵文字に対応する為の各種出力を排除する */
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'admin_print_scripts', 'print_emoji_detection_script' );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
remove_action( 'admin_print_styles', 'print_emoji_styles' );

/* wlwmanifestの出力を排除する */
remove_action('wp_head', 'wlwmanifest_link');

/* 外部ブログツールからの投稿を行う為の出力を排除する */
remove_action('wp_head', 'rsd_link');

/* 短縮URLの出力を排除する */
remove_action('wp_head', 'wp_shortlink_wp_head');

/* DNS Prefetchingの出力を排除する */
remove_action('wp_head', 'wp_resource_hints', 2);

/* RSSフィードの出力を排除する */
remove_action( 'wp_head', 'feed_links', 2 );
remove_action( 'wp_head', 'feed_links_extra', 3 );

/* ブロックエディタ（Gutenberg）用CSSの出力を排除する */
function remove_editor_style() {
wp_dequeue_style('wp-block-library');
}
/* global-stylesのインラインCSS出力を排除する */
add_action('wp_enqueue_scripts', 'remove_global_styles');
function remove_global_styles() {
wp_dequeue_style('global-styles');
}
add_action( 'wp_enqueue_scripts', 'remove_classic_theme_style' );
function remove_classic_theme_style() {
	wp_dequeue_style( 'classic-theme-styles' );
}


// 共通に読み込むスタイルとスクリプト //////////
function ourstory_enqueue_scripts(){
  wp_enqueue_style(
    'site-common-foundation-css',
    home_url(). '/common/css/foundation.css',
    array(),
    '1.0.0',
  );
  wp_enqueue_style(
    'site-common-layout-css',
    home_url(). '/common/css/layout.css',
    array('site-common-foundation-css'),
    '1.0.0',
  );
  wp_enqueue_style(
    'site-common-object-css',
    home_url(). '/common/css/object.css',
    array('site-common-layout-css'),
    '1.0.0',
  );
  /* Site Updateカテゴリのみ読み込むスタイルシート */
  if(get_post_type()== 'update'){
    wp_enqueue_style(
      'update-common-css',
      home_url(). '/update/css/update.css',
      array('site-common-object-css'),
      '1.0.0',
    );
  }
  wp_enqueue_script(
    'site-common-js',
    home_url(). '/common/js/base.js',
    array(),
    '1.0.0',
    true
  );
}
add_action('wp_enqueue_scripts', 'ourstory_enqueue_scripts');


//特定のカスタム投稿にのみCSSを適用する