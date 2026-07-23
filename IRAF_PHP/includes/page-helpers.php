<?php
// ── Generic content page template helper ──────────────────────────────────
// Usage: include this after setting $title, $breadcrumb, $sections array

function renderPageBanner(string $title, string $sub = '', string $breadcrumb = ''): void {
    echo '<div class="page-banner"><div class="container-xl page-banner-content">';
    if ($breadcrumb) {
        echo '<nav aria-label="breadcrumb" class="breadcrumb-iraf"><ol class="breadcrumb mb-3">';
        echo '<li class="breadcrumb-item"><a href="' . APP_URL . '/">Home</a></li>';
        echo '<li class="breadcrumb-item active">' . htmlspecialchars($breadcrumb) . '</li>';
        echo '</ol></nav>';
    }
    echo '<h1 class="section-title text-white">' . $title . '</h1>';
    if ($sub) echo '<p class="text-white-50">' . htmlspecialchars($sub) . '</p>';
    echo '</div></div>';
}

function renderSection(string $tag, string $title, string $body, string $imgSrc = '', bool $reverse = false): void {
    $imgCol = $imgSrc ? '<div class="col-lg-5 fade-in-up"><img src="' . APP_URL . '/assets/images/' . $imgSrc . '" class="img-fluid rounded-4 shadow-sm" loading="lazy" alt="' . $tag . '" /></div>' : '';
    $txtCol = '<div class="col-lg-' . ($imgSrc ? '7' : '12') . ' fade-in-up">
      <div class="section-tag">' . $tag . '</div>
      <h2 class="section-title">' . $title . '</h2>
      <div class="iraf-divider"></div>
      <div class="text-muted" style="line-height:1.9">' . $body . '</div>
    </div>';
    $cols = $imgSrc ? ($reverse ? $imgCol . $txtCol : $txtCol . $imgCol) : $txtCol;
    echo '<section class="section-pad"><div class="container-xl"><div class="row align-items-center g-5">' . $cols . '</div></div></section>';
}
