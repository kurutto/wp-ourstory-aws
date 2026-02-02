<?php get_header(); ?>
<main>
  <?php if( have_posts()): ?>
    <?php
    while( have_posts()):
      the_post();
      ?>

      <h2 class="c-ud-title--2"><?php the_title(); ?></h2>
      <p class="c-ud-date"><time datetime="<?php echo get_the_date(); ?>"><?php echo get_the_date(); ?></time></p>
      <!-- <?php the_content(); ?> -->
    <?php endWhile; ?>
  <?php endif; ?>
</main>
<?php get_footer(); ?>