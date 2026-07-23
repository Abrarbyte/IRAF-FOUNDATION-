</main>
<!-- ═══ FOOTER ═══════════════════════════════════════════════════════════════ -->
<footer class="iraf-footer">
  <div class="container-xl">
    <div class="row g-4">

      <!-- About Column -->
      <div class="col-lg-4 col-md-6">
        <div class="footer-brand">
          <img src="<?= APP_URL ?>/assets/images/IRAF05.png" alt="IRAF Logo" class="footer-logo" />
          <h5>IRAF Foundation</h5>
        </div>
        <p class="footer-desc">
          Intentional Research Action Foundation — a humanitarian NGO committed to
          education, health, environment, and emergency relief worldwide.
        </p>
        <div class="footer-socials">
          <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
          <a href="#" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
          <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
          <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
          <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
        </div>
      </div>

      <!-- Quick Links -->
      <div class="col-lg-2 col-md-6">
        <h6 class="footer-heading">Quick Links</h6>
        <ul class="footer-links">
          <li><a href="<?= APP_URL ?>/">Home</a></li>
          <li><a href="<?= APP_URL ?>/?page=about">About Us</a></li>
          <li><a href="<?= APP_URL ?>/?page=mission">Our Mission</a></li>
          <li><a href="<?= APP_URL ?>/?page=our-project">Our Projects</a></li>
          <li><a href="<?= APP_URL ?>/?page=donate">Donate</a></li>
          <li><a href="<?= APP_URL ?>/?page=contact">Contact</a></li>
        </ul>
      </div>

      <!-- Areas of Impact -->
      <div class="col-lg-2 col-md-6">
        <h6 class="footer-heading">Areas of Impact</h6>
        <ul class="footer-links">
          <li><a href="<?= APP_URL ?>/?page=education">Education</a></li>
          <li><a href="<?= APP_URL ?>/?page=health">Health</a></li>
          <li><a href="<?= APP_URL ?>/?page=environment">Environment</a></li>
          <li><a href="<?= APP_URL ?>/?page=development">Development</a></li>
          <li><a href="<?= APP_URL ?>/?page=areas-of-impact">Areas of Impact</a></li>
        </ul>
      </div>

      <!-- Contact Info -->
      <div class="col-lg-4 col-md-6">
        <h6 class="footer-heading">Contact Us</h6>
        <ul class="footer-contact">
          <li><i class="fas fa-map-marker-alt"></i> India</li>
          <li><i class="fas fa-envelope"></i> info@iraffoundation.org</li>
          <li><i class="fas fa-globe"></i> www.iraffoundation.org</li>
        </ul>
        <a href="<?= APP_URL ?>/?page=donate" class="btn iraf-donate-btn mt-3 w-100">
          <i class="fas fa-heart me-2"></i>Donate Now
        </a>
      </div>

    </div>

    <hr class="footer-divider" />

    <div class="footer-bottom">
      <p>&copy; <?= date('Y') ?> Intentional Research Action Foundation (IRAF). All rights reserved.</p>
      <p class="footer-tech">
        Built with <span>Core PHP</span> · <span>jQuery</span> · <span>AJAX</span> · <span>MySQL</span>
      </p>
    </div>
  </div>
</footer>

<!-- Auth Modal Popup (User Login / Signup / Admin Login) -->
<?php include __DIR__ . '/auth-modal.php'; ?>

<!-- ═══ WhatsApp Float Button ════════════════════════════════════════════════ -->
<a href="https://wa.me/+91XXXXXXXXXX" class="whatsapp-float" target="_blank" rel="noopener"
   aria-label="Chat on WhatsApp">
  <i class="fab fa-whatsapp"></i>
</a>

<!-- ═══ Scroll To Top ════════════════════════════════════════════════════════ -->
<button class="scroll-top-btn" id="scrollTopBtn" aria-label="Scroll to top">
  <i class="fas fa-chevron-up"></i>
</button>

<!-- ═══ Scripts ══════════════════════════════════════════════════════════════ -->
<!-- jQuery 3.7 -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<!-- Bootstrap 5 JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<!-- Main JS (jQuery global handlers) -->
<script src="<?= APP_URL ?>/assets/js/main.js"></script>
<!-- Page-specific JS injected by each page -->
<?php if (!empty($extraJS)) echo $extraJS; ?>

</body>
</html>
