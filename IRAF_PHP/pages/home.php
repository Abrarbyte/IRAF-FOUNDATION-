<?php
$pageTitle = 'IRAF Foundation — Humanitarian NGO | Education, Health, Environment';
$pageMeta  = 'IRAF Foundation is a humanitarian NGO working in education, health, environment, emergency relief and sustainable development.';
?>

<!-- ═══ HERO ══════════════════════════════════════════════════════════════ -->
<section class="iraf-hero">
  <div class="container-xl">
    <div class="row align-items-center">
      <div class="col-lg-7">
        <div class="hero-content">
          <div class="hero-tag">
            <span>🌍</span> Humanitarian NGO
          </div>
          <h1 class="hero-title">
            Making a <span class="green">Real Difference</span><br/>
            In Lives That Matter
          </h1>
          <p class="hero-subtitle">
            Intentional Research Action Foundation — working at the frontlines of education,
            healthcare, environmental protection, and emergency relief across the globe.
          </p>
          <div class="hero-actions">
            <a href="<?= APP_URL ?>/?page=donate" class="btn-hero-primary">
              <i class="fas fa-heart me-2"></i> Donate Now
            </a>
            <a href="<?= APP_URL ?>/?page=about" class="btn-hero-outline">
              Learn More <i class="fas fa-arrow-right ms-2"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ═══ STATS BAR ════════════════════════════════════════════════════════ -->
<section class="section-pad-sm bg-white">
  <div class="container-xl">
    <div class="stats-bar">
      <div class="row g-3 text-center">
        <div class="col-6 col-md-3 stat-item">
          <span class="stat-number" data-target="5000" data-suffix="+">0</span>
          <span class="stat-label">Lives Impacted</span>
        </div>
        <div class="col-6 col-md-3 stat-item">
          <span class="stat-number" data-target="12" data-suffix="+">0</span>
          <span class="stat-label">Countries Reached</span>
        </div>
        <div class="col-6 col-md-3 stat-item">
          <span class="stat-number" data-target="48" data-suffix="+">0</span>
          <span class="stat-label">Active Projects</span>
        </div>
        <div class="col-6 col-md-3 stat-item">
          <span class="stat-number" data-target="200" data-suffix="+">0</span>
          <span class="stat-label">Volunteers</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ═══ AREAS OF IMPACT ═══════════════════════════════════════════════════ -->
<section class="section-pad bg-white">
  <div class="container-xl">
    <div class="text-center mb-5 fade-in-up">
      <div class="section-tag">What We Do</div>
      <h2 class="section-title">Our <span>Areas of Impact</span></h2>
      <p class="section-subtitle mx-auto">
        We focus on four core pillars that create lasting change in communities worldwide.
      </p>
    </div>
    <div class="row g-4">
      <?php
      $impacts = [
        ['icon' => 'fa-graduation-cap', 'color' => '#3b82f6', 'title' => 'Education',
         'desc'  => 'Providing access to quality education, scholarships, and learning resources for underprivileged communities.',
         'page'  => 'education'],
        ['icon' => 'fa-heartbeat',      'color' => '#ef4444', 'title' => 'Health',
         'desc'  => 'Medical aid, vaccination programs, maternal health support and mental wellness initiatives.',
         'page'  => 'health'],
        ['icon' => 'fa-leaf',           'color' => '#22c55e', 'title' => 'Environment',
         'desc'  => 'Conservation, clean water access, sustainable farming and climate resilience programs.',
         'page'  => 'environment'],
        ['icon' => 'fa-building',       'color' => '#f59e0b', 'title' => 'Development',
         'desc'  => 'Economic development, livelihood training, and community infrastructure improvement.',
         'page'  => 'development'],
      ];
      foreach ($impacts as $i => $item): ?>
      <div class="col-sm-6 col-lg-3 fade-in-up" style="transition-delay: <?= $i * 0.1 ?>s">
        <div class="impact-card h-100">
          <div class="impact-icon">
            <i class="fas <?= $item['icon'] ?>" style="color: <?= $item['color'] ?>"></i>
          </div>
          <h5 class="fw-700 mb-2"><?= $item['title'] ?></h5>
          <p class="text-muted small mb-3"><?= $item['desc'] ?></p>
          <a href="<?= APP_URL ?>/?page=<?= $item['page'] ?>" class="btn-iraf-outline btn d-inline-flex align-items-center gap-2" style="font-size:0.82rem; padding:8px 20px">
            Learn More <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- ═══ MISSION STRIP ══════════════════════════════════════════════════════ -->
<section class="section-pad" style="background: linear-gradient(135deg,#0a1628,#0d2137);">
  <div class="container-xl">
    <div class="row align-items-center g-5">
      <div class="col-lg-6 fade-in-up">
        <div class="section-tag">Our Mission</div>
        <h2 class="section-title text-white">Driven by Purpose,<br/><span>Powered by People</span></h2>
        <div class="iraf-divider"></div>
        <p class="text-white-50 mb-4" style="line-height:1.9">
          IRAF was founded on the belief that every individual deserves access to quality education,
          healthcare, and a safe environment. We research, plan and act — turning compassion into measurable impact.
        </p>
        <a href="<?= APP_URL ?>/?page=mission" class="btn-iraf btn">
          Read Our Mission <i class="fas fa-arrow-right ms-2"></i>
        </a>
      </div>
      <div class="col-lg-6 fade-in-up">
        <img src="<?= APP_URL ?>/assets/images/our_mission.png" alt="IRAF Mission"
             class="img-fluid rounded-4 shadow-lg" loading="lazy" />
      </div>
    </div>
  </div>
</section>

<!-- ═══ RECENT NEWS (AJAX-loaded) ════════════════════════════════════════= -->
<section class="section-pad bg-white">
  <div class="container-xl">
    <div class="d-flex align-items-center justify-content-between mb-5">
      <div>
        <div class="section-tag">Latest Updates</div>
        <h2 class="section-title mb-0">News &amp; <span>Stories</span></h2>
      </div>
      <a href="<?= APP_URL ?>/?page=news" class="btn-iraf-outline btn d-none d-md-inline-flex">
        View All <i class="fas fa-arrow-right ms-2"></i>
      </a>
    </div>
    <!-- AJAX will populate this -->
    <div id="newsGrid" class="row g-4">
      <div class="col-12 text-center py-4">
        <div class="iraf-spinner"></div> Loading news...
      </div>
    </div>
  </div>
</section>

<!-- ═══ DONATE CTA ════════════════════════════════════════════════════════ -->
<section class="section-pad" style="background: linear-gradient(135deg, var(--iraf-green), #006b52);">
  <div class="container-xl text-center text-white fade-in-up">
    <h2 class="section-title text-white mb-3">Ready to Make a Difference?</h2>
    <p class="mb-5 opacity-75" style="font-size:1.05rem; max-width:540px; margin:0 auto 32px">
      Your donation — no matter the size — changes lives. Join thousands of supporters worldwide.
    </p>
    <a href="<?= APP_URL ?>/?page=donate" class="btn btn-light btn-lg px-5 fw-700 rounded-pill"
       style="color: var(--iraf-green);">
      <i class="fas fa-heart me-2"></i> Donate Now
    </a>
  </div>
</section>

<script>
$(function () {
  // AJAX: Load news cards on homepage
  $.ajax({
    url: '<?= APP_URL ?>/api/donations.php',
    data: { action: 'recent_news' },
    method: 'GET',
    dataType: 'json',
    success: function (res) {
      if (res.success && res.data.length) {
        let html = '';
        res.data.forEach(function (item) {
          html += `
            <div class="col-md-6 col-lg-4 fade-in-up">
              <div class="iraf-card h-100">
                <div class="section-tag mb-2">${item.category}</div>
                <h5 class="fw-700 mb-2">${item.title}</h5>
                <p class="text-muted small mb-3">${item.excerpt}</p>
                <small class="text-muted"><i class="fas fa-calendar me-1"></i>${item.date}</small>
              </div>
            </div>`;
        });
        $('#newsGrid').html(html);
        $('.fade-in-up').addClass('visible');
      } else {
        $('#newsGrid').html('<div class="col-12 text-center text-muted">No news available yet.</div>');
      }
    },
    error: function () {
      $('#newsGrid').html('<div class="col-12 text-center text-muted">Could not load news.</div>');
    }
  });
});
</script>
