<?php
/**
 * Title: Banner Carrusel Editorial (Compacto y Visual)
 * Slug: revista-fan-kpop/hero-banner-carousel
 * Categories: revista-fan
 */
?>
<!-- wp:group {"className":"rf-hero-carousel","style":{"spacing":{"margin":{"top":"18px","bottom":"40px"}}},"layout":{"type":"default"}} -->
<div class="wp-block-group rf-hero-carousel" style="margin-top:18px;margin-bottom:40px">
	<!-- wp:group {"className":"rf-hero-slides","layout":{"type":"default"}} -->
	<div class="wp-block-group rf-hero-slides">

		<!-- wp:cover {"url":"https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80","dimRatio":20,"overlayColor":"ink","minHeight":460,"minHeightUnit":"px","className":"rf-hero-slide"} -->
		<div class="wp-block-cover rf-hero-slide" style="min-height:460px">
			<span aria-hidden="true" class="wp-block-cover__background has-ink-background-color has-background-dim-20 has-background-dim"></span>
			<img class="wp-block-cover__image-background" alt="Slide 1" src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80" data-object-fit="cover"/>
			<div class="wp-block-cover__inner-container">
				<!-- wp:paragraph {"placeholder":"Añade texto, título o botones aquí...","style":{"typography":{"fontSize":"1.1rem"}}} -->
				<p></p>
				<!-- /wp:paragraph -->
			</div>
		</div>
		<!-- /wp:cover -->

		<!-- wp:cover {"url":"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80","dimRatio":20,"overlayColor":"ink","minHeight":460,"minHeightUnit":"px","className":"rf-hero-slide"} -->
		<div class="wp-block-cover rf-hero-slide" style="min-height:460px">
			<span aria-hidden="true" class="wp-block-cover__background has-ink-background-color has-background-dim-20 has-background-dim"></span>
			<img class="wp-block-cover__image-background" alt="Slide 2" src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80" data-object-fit="cover"/>
			<div class="wp-block-cover__inner-container">
				<!-- wp:paragraph {"placeholder":"Añade texto, título o botones aquí...","style":{"typography":{"fontSize":"1.1rem"}}} -->
				<p></p>
				<!-- /wp:paragraph -->
			</div>
		</div>
		<!-- /wp:cover -->

		<!-- wp:cover {"url":"https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?auto=format&fit=crop&w=1600&q=80","dimRatio":20,"overlayColor":"ink","minHeight":460,"minHeightUnit":"px","className":"rf-hero-slide"} -->
		<div class="wp-block-cover rf-hero-slide" style="min-height:460px">
			<span aria-hidden="true" class="wp-block-cover__background has-ink-background-color has-background-dim-20 has-background-dim"></span>
			<img class="wp-block-cover__image-background" alt="Slide 3" src="https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?auto=format&fit=crop&w=1600&q=80" data-object-fit="cover"/>
			<div class="wp-block-cover__inner-container">
				<!-- wp:paragraph {"placeholder":"Añade texto, título o botones aquí...","style":{"typography":{"fontSize":"1.1rem"}}} -->
				<p></p>
				<!-- /wp:paragraph -->
			</div>
		</div>
		<!-- /wp:cover -->

	</div>
	<!-- /wp:group -->

	<!-- wp:html -->
	<div class="rf-hero-controls">
		<button type="button" class="rf-hero-btn" data-rf-prev aria-label="Anterior">←</button>
		<button type="button" class="rf-hero-btn" data-rf-next aria-label="Siguiente">→</button>
	</div>
	<!-- /wp:html -->
</div>
<!-- /wp:group -->
