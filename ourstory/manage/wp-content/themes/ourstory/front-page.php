<?php
require_once get_template_directory() . '/inc/json-loader.php';

$modules  = load_json_list(ABSPATH . '../home/data/modules_list.json','modules');
$practices = load_json_list(ABSPATH . '../home/data/practices_list.json', 'practices');
$plugins   = load_json_list(ABSPATH . '../home/data/plugins_list.json', 'plugins');
$articles  = load_json_list(ABSPATH . '../home/data/articles_list.json', 'articles');
?>
<!DOCTYPE html>
<html lang="ja">
<head>
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MZGLRXBV');</script>
  <!-- End Google Tag Manager -->
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Our Story</title>
  <meta name="description" content="主にJavaScriptの練習のためにサイトを作成します。">
  <link rel="stylesheet" href="/ourstory/common/css/foundation.css">
  <link rel="stylesheet" href="/ourstory/common/css/layout.css">
  <link rel="stylesheet" href="/ourstory/common/css/object.css">
  <link rel="stylesheet" href="/ourstory/home/css/index.css">
  <link rel="icon" href="/ourstory/common/img/favicon.ico">
</head>
<body class="home">
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MZGLRXBV"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
    <div class="l-kv">
      <div class="p-kv-video-box">
        <div class="p-kv-video-box__cover"></div>
      </div>
      <div class="p-kv-text-box">
        <h1>
          <svg role="img" aria-label="Our Story" id="_レイヤー_1" data-name="レイヤー 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 372.84 56.76">
            <g class="p-kv-text-box__items" data-name="p-kv-text-box__items">
              <title>Our Story</title>
              <path id="p-kv-text-box__item--1" class="p-kv-text-box__item"  d="m25.26,43.56c-3.72,0-7.12-.55-10.2-1.65-3.08-1.1-5.74-2.63-7.98-4.59-2.24-1.96-3.98-4.26-5.22-6.9-1.24-2.64-1.86-5.52-1.86-8.64s.62-6,1.86-8.64c1.24-2.64,2.99-4.94,5.25-6.9,2.26-1.96,4.92-3.49,7.98-4.59s6.43-1.65,10.11-1.65,7.06.55,10.14,1.65c3.08,1.1,5.74,2.63,7.98,4.59,2.24,1.96,3.98,4.26,5.22,6.9,1.24,2.64,1.86,5.52,1.86,8.64s-.62,6-1.86,8.64c-1.24,2.64-2.98,4.94-5.22,6.9-2.24,1.96-4.9,3.49-7.98,4.59-3.08,1.1-6.44,1.65-10.08,1.65Zm-.06-9.6c2.16,0,4.15-.31,5.97-.93,1.82-.62,3.39-1.48,4.71-2.58,1.32-1.1,2.34-2.39,3.06-3.87.72-1.48,1.08-3.08,1.08-4.8s-.36-3.32-1.08-4.8c-.72-1.48-1.74-2.77-3.06-3.87-1.32-1.1-2.89-1.96-4.71-2.58-1.82-.62-3.81-.93-5.97-.93s-4.14.31-5.94.93c-1.8.62-3.37,1.47-4.71,2.55-1.34,1.08-2.36,2.36-3.06,3.84-.7,1.48-1.05,3.1-1.05,4.86s.35,3.33,1.05,4.83c.7,1.5,1.72,2.79,3.06,3.87,1.34,1.08,2.91,1.93,4.71,2.55,1.8.62,3.78.93,5.94.93Z"/>
              <path id="p-kv-text-box__item--2" class="p-kv-text-box__item"  d="m74.22,43.62c-2.72,0-5.09-.6-7.11-1.8-2.02-1.2-3.57-2.96-4.65-5.28-1.08-2.32-1.62-5.1-1.62-8.34V11.1h9.6v15.36c0,1.88.26,3.46.78,4.74.52,1.28,1.34,2.25,2.46,2.91,1.12.66,2.54.99,4.26.99,1.2,0,2.32-.19,3.36-.57,1.04-.38,1.97-.91,2.79-1.59.82-.68,1.46-1.52,1.92-2.52.46-1,.69-2.1.69-3.3V11.1h9.6v31.86h-9l-.42-6.54,1.74-.72c-.48,1.32-1.38,2.59-2.7,3.81-1.32,1.22-2.97,2.21-4.95,2.97-1.98.76-4.23,1.14-6.75,1.14Z"/>
              <path id="p-kv-text-box__item--3" class="p-kv-text-box__item"  d="m111.24,42.96V11.1h9.18l.42,11.52-2.76-.54c.64-2.16,1.66-4.12,3.06-5.88,1.4-1.76,3.06-3.16,4.98-4.2,1.92-1.04,3.94-1.56,6.06-1.56,1.24,0,2.46.13,3.66.39,1.2.26,2.2.61,3,1.05l-2.58,10.38c-.72-.52-1.71-.92-2.97-1.2-1.26-.28-2.51-.42-3.75-.42-1.36,0-2.59.21-3.69.63-1.1.42-2.02,1-2.76,1.74-.74.74-1.29,1.56-1.65,2.46-.36.9-.54,1.85-.54,2.85v14.64h-9.66Z"/>
              <path id="p-kv-text-box__item--4" class="p-kv-text-box__item"  d="m181.62,43.56c-3.24,0-6.19-.31-8.85-.93-2.66-.62-5.06-1.49-7.2-2.61-2.14-1.12-4.09-2.42-5.85-3.9l5.16-7.86c2.88,2.44,5.8,4.17,8.76,5.19,2.96,1.02,5.84,1.53,8.64,1.53,1.24,0,2.49-.13,3.75-.39,1.26-.26,2.32-.7,3.18-1.32.86-.62,1.29-1.49,1.29-2.61,0-.64-.2-1.19-.6-1.65-.4-.46-.96-.84-1.68-1.14-.72-.3-1.57-.55-2.55-.75-.98-.2-2.01-.37-3.09-.51-1.08-.14-2.2-.29-3.36-.45-2.72-.32-5.12-.82-7.2-1.5-2.08-.68-3.87-1.54-5.37-2.58s-2.64-2.29-3.42-3.75c-.78-1.46-1.17-3.13-1.17-5.01,0-2.08.49-3.95,1.47-5.61.98-1.66,2.37-3.06,4.17-4.2,1.8-1.14,3.87-2.01,6.21-2.61,2.34-.6,4.85-.9,7.53-.9,2.88,0,5.47.28,7.77.84,2.3.56,4.33,1.32,6.09,2.28,1.76.96,3.2,2.04,4.32,3.24l-5.28,6.84c-1.12-1-2.4-1.83-3.84-2.49s-2.96-1.17-4.56-1.53c-1.6-.36-3.16-.54-4.68-.54-1.64,0-3.09.15-4.35.45s-2.27.73-3.03,1.29c-.76.56-1.14,1.28-1.14,2.16,0,.8.31,1.46.93,1.98.62.52,1.44.94,2.46,1.26s2.13.58,3.33.78c1.2.2,2.4.36,3.6.48,2.32.32,4.57.72,6.75,1.2,2.18.48,4.13,1.16,5.85,2.04,1.72.88,3.07,2.06,4.05,3.54.98,1.48,1.47,3.4,1.47,5.76,0,2.96-.85,5.48-2.55,7.56-1.7,2.08-4.02,3.67-6.96,4.77-2.94,1.1-6.29,1.65-10.05,1.65Z"/>
              <path id="p-kv-text-box__item--5" class="p-kv-text-box__item"  d="m209.22,19.5v-8.4h27.48v8.4h-27.48Zm8.22,23.46V1.74h9.6v41.22h-9.6Z"/>
              <path id="p-kv-text-box__item--6" class="p-kv-text-box__item"  d="m264.84,43.56c-4.04,0-7.62-.71-10.74-2.13-3.12-1.42-5.55-3.38-7.29-5.88-1.74-2.5-2.61-5.35-2.61-8.55s.87-6.1,2.61-8.58c1.74-2.48,4.17-4.43,7.29-5.85s6.7-2.13,10.74-2.13,7.66.71,10.74,2.13c3.08,1.42,5.5,3.37,7.26,5.85,1.76,2.48,2.64,5.34,2.64,8.58s-.88,6.05-2.64,8.55c-1.76,2.5-4.18,4.46-7.26,5.88-3.08,1.42-6.66,2.13-10.74,2.13Zm.06-8.28c2.04,0,3.87-.35,5.49-1.05,1.62-.7,2.93-1.67,3.93-2.91,1-1.24,1.46-2.68,1.38-4.32.08-1.64-.38-3.09-1.38-4.35-1-1.26-2.31-2.24-3.93-2.94-1.62-.7-3.45-1.05-5.49-1.05s-3.9.35-5.58,1.05c-1.68.7-3,1.68-3.96,2.94-.96,1.26-1.42,2.71-1.38,4.35-.04,1.64.42,3.08,1.38,4.32.96,1.24,2.28,2.21,3.96,2.91,1.68.7,3.54,1.05,5.58,1.05Z"/>
              <path id="p-kv-text-box__item--7" class="p-kv-text-box__item"  d="m296.76,42.96V11.1h9.18l.42,11.52-2.76-.54c.64-2.16,1.66-4.12,3.06-5.88,1.4-1.76,3.06-3.16,4.98-4.2,1.92-1.04,3.94-1.56,6.06-1.56,1.24,0,2.46.13,3.66.39,1.2.26,2.2.61,3,1.05l-2.58,10.38c-.72-.52-1.71-.92-2.97-1.2-1.26-.28-2.51-.42-3.75-.42-1.36,0-2.59.21-3.69.63-1.1.42-2.02,1-2.76,1.74-.74.74-1.29,1.56-1.65,2.46-.36.9-.54,1.85-.54,2.85v14.64h-9.66Z"/>
              <path id="p-kv-text-box__item--8" class="p-kv-text-box__item"  d="m338.64,56.76l9.18-17.04-.42,4.74-18.18-33.36h11.16l8.46,17.04c.68,1.28,1.33,2.6,1.95,3.96.62,1.36,1.15,2.72,1.59,4.08l-2.22.18c.44-1.12.98-2.39,1.62-3.81.64-1.42,1.28-2.83,1.92-4.23l8.04-17.22h11.1l-17.28,32.1-7.02,13.56h-9.9Z"/>
            </g>
          </svg>
        </h1>
        <p>This site is my practice for web design<br> and web technology.</p>
      </div>
    </div>
    <div class="l-home-main">
      <section class="p-ud-area" id="site-update">
        <h2 class="p-ud-area__title">SITE UPDATE</h2>
        <div class="p-ud-area__container">
          <ul class="c-home-date-list" id="p-ud-area__list">
            <?php
              $args = array(
                'post_type' => 'update',
                'post_status' => 'publish',
                'orderby' => 'post_date',
                'order' => 'DESC'
              );
              $the_query = new WP_Query($args);
              $found_posts = $the_query->found_posts;
              $updates = array(); // JavaScript用にデータを格納
              $j=0;
              if ($the_query->have_posts()) :
                while ($the_query->have_posts()) :
                  $the_query->the_post();
                  // JavaScript用にデータを配列に追加（全件）
                  $updates[] = array(
                    'link' => get_permalink(),
                    'date' => get_the_date('Y.m.d'),
                    'title' => get_the_title()
                  );
                  // HTML出力は最初の5件のみ
                  if ($j < 5) :
              ?>
              <li><a href="<?php the_permalink(); ?>"><span class="c-home-date-list__date"><?php the_date('Y.m.d'); ?></span><span class="c-home-date-list__title"><?php the_title(); ?></span></a></li>
            <?php
                  endif;
                  $j++;
                endwhile;
              endif;
              wp_reset_postdata(); // クエリをリセット
            ?>
          </ul>

          <?php
            if($found_posts > 5){
              $updatePagerLen = ceil($found_posts / 5);
              print '<ul class="c-home-pager">';
              for($i=0;$i<$updatePagerLen;$i++){
                $pagerNo = $i + 1;
                print "<li class=\"c-home-pager__item\"><button aria-label=\"リンクリストのページネーション{$pagerNo}\">{$pagerNo}</button></li>";
              }
              print '</ul>';
            }
          ?>
        </div>
      </section>
      <div class="p-home-box">
        <section class="p-module-area" id="module">
          <h2 class="c-title--3">MODULE</h2>
          <ul class="c-home-list--dot" id="p-module-area__list">
            <?php
            if ($modules === NULL) {
              print '<li>現在記事はありません</li></ul>';
            }else{
              $moduleArrLen = count($modules);
              for($i=0;$i<5;$i++){
                if(isset($modules[$i])){
                print '<li><a href="' . $modules[$i]["link"] . '">' . $modules[$i]["title"] . '</a></li>';
                }
              }
              print '</ul>';
              if($moduleArrLen > 5){
              $modulePagerLen = ceil($moduleArrLen / 5);
              print '<ul class="c-home-pager">';
              for($i=0;$i<$modulePagerLen;$i++){
                $pagerNo = $i + 1;
                print "<li class=\"c-home-pager__item\"><button aria-label=\"リンクリストのページネーション{$pagerNo}\">{$pagerNo}</button></li>";
              }
              print '</ul>';
            }
          }
          ?>
        </section>
        <section class="p-practice-area" id="practice">
          <h2 class="c-title--3">PRACTICE</h2>
          <ul class="c-home-list--dot" id="p-practice-area__list">
            <?php
            if ($practices === NULL) {
              print '<li>現在記事はありません</li></ul>';
            }else{
              $practiceArrLen = count($practices);
              for($i=0;$i<5;$i++){
                if(isset($practices[$i])){
                print '<li><a href="' . $practices[$i]["link"] . '">' . $practices[$i]["title"] . '</a></li>';
                }
              }
              print '</ul>';
              if($practiceArrLen > 5){
                $practicePagerLen = ceil($practiceArrLen / 5);
                print '<ul class="c-home-pager">';
                for($i=0;$i<$practicePagerLen;$i++){
                  $pagerNo = $i + 1;
                  print "<li class=\"c-home-pager__item\"><button aria-label=\"リンクリストのページネーション{$pagerNo}\">{$pagerNo}</button></li>";
                }
                print '</ul>';
              }
            }
          ?>
        </section>
        <section class="p-plugin-area" id="plugin">
          <h2 class="c-title--3">PLUGIN</h2>
          <ul class="c-home-list--dot" id="plugin-area__list">
            <?php
            if ($plugins === NULL) {
              print '<li>現在記事はありません</li></ul>';
            }else{
              $pluginArrLen = count($plugins);
              for($i=0;$i<5;$i++){
                if(isset($plugins[$i])){
                  print '<li><a href="' . $plugins[$i]["link"] . '">' . $plugins[$i]["title"] . '</a></li>';
                }
              }
              print '</ul>';
              if($pluginArrLen > 5){
                $pluginPagerLen = ceil($pluginArrLen / 5);
                print '<ul class="c-home-pager">';
                for($i=0;$i<$pluginPagerLen;$i++){
                  $pagerNo = $i + 1;
                  print "<li class=\"c-home-pager__item\"><button aria-label=\"リンクリストのページネーション{$pagerNo}\">{$pagerNo}</button></li>";
                }
                print '</ul>';
              }
            }
          ?>
        </section>
      </div>
      <section class="p-article-area">
        <h2 class="p-article-area__title">PICKUP ARTICLES</h2>
        <ul class="c-home-date-list" id="p-article-area__list">
          <?php
            if ($articles === NULL) {
              print '<li>現在記事はありません</li>';
            }else{
              for($i=0;$i<5;$i++){
                if(isset($articles[$i])){
                  print '<li><a href="' . $articles[$i]["link"] . '" target="_blank"><span class="c-home-date-list__date">' . $articles[$i]["date"] . '</span><span class="c-home-date-list__title">' . $articles[$i]["title"] . '</span></a></li>';
                }
              }
            }
          ?>
        </ul>
      </section>
    </div>
    <!-- footer --> 
    <footer>
      <p class="c-footer-copyright">&copy;&nbsp;2026&nbsp;ourstory</p>
    </footer>
    <!-- footer end -->
  <div class="p-home-window-box"></div>
  <script>
    // PHPデータをJavaScriptに渡す
    window.homeData = {
      updates: <?php echo json_encode($updates); ?>,
      modules: <?php echo json_encode($modules); ?>,
      practices: <?php echo json_encode($practices); ?>,
      plugins: <?php echo json_encode($plugins); ?>,
      articles: <?php echo json_encode($articles); ?>
    };
  </script>
  <script defer src="https://polyfill-fastly.io/v3/polyfill.min.js?features=ResizeObserver"></script>
  <script defer src="/ourstory/home/js/index.js"></script>
</body>
</html>