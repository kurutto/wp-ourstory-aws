<?php get_header(); ?>
<main>
  <?php if( have_posts()): 
    while( have_posts()):
      the_post();
      ?>

      <h2 class="c-ud-title--2"><?php the_title(); ?></h2>
      <p class="c-ud-date"><time datetime="<?php echo get_the_date(); ?>"><?php echo get_the_date(); ?></time></p>
      <p class="c-ud-lead"><?php the_field('cf_ud_lead'); ?></p>
      <?php
      $i = 1;
      while(get_field("cf_ud_h3_{$i}")){
      ?>
      <h3 class="c-title--3"><?php the_field("cf_ud_h3_{$i}"); ?></h3>
      <?php 
        the_field("cf_ud_contents_{$i}");
        $i++;
      }
    endWhile;
  endif; ?>
</main>
<?php get_footer(); ?>