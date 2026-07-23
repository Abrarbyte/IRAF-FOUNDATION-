/**
 * IRAF Foundation — main.js
 * jQuery global handlers: navbar scroll, animations, scroll-to-top, WhatsApp
 */

$(function () {

  /* ── Navbar: add .scrolled class on scroll ─────────────────────── */
  const $navbar = $('.iraf-navbar');
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 50) {
      $navbar.addClass('scrolled');
    } else {
      $navbar.removeClass('scrolled');
    }
  });

  /* ── Scroll-to-Top button ──────────────────────────────────────── */
  const $scrollBtn = $('#scrollTopBtn');
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) {
      $scrollBtn.addClass('visible');
    } else {
      $scrollBtn.removeClass('visible');
    }
  });
  $scrollBtn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500, 'swing');
  });

  /* ── Intersection Observer: fade-in-up on scroll ───────────────── */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).addClass('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    $('.fade-in-up').each(function () {
      observer.observe(this);
    });
  } else {
    // Fallback for older browsers
    $('.fade-in-up').addClass('visible');
  }

  /* ── Active nav link highlight ─────────────────────────────────── */
  const currentPage = window.location.search;
  $('.iraf-link, .dropdown-item').each(function () {
    const href = $(this).attr('href') || '';
    if (href && currentPage && href.includes(currentPage.split('?')[1])) {
      $(this).addClass('active');
    }
    if (!currentPage && (href.endsWith('/iraf/') || href.endsWith('index.php'))) {
      $(this).addClass('active');
    }
  });

  /* ── Counter animation for stats ───────────────────────────────── */
  function animateCounter($el) {
    const target  = parseInt($el.data('target'), 10);
    const suffix  = $el.data('suffix') || '';
    const duration = 1800;
    const step    = Math.ceil(target / (duration / 16));
    let current   = 0;

    const timer = setInterval(function () {
      current = Math.min(current + step, target);
      $el.text(current.toLocaleString() + suffix);
      if (current >= target) clearInterval(timer);
    }, 16);
  }

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter($(entry.target));
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    $('[data-target]').each(function () {
      counterObserver.observe(this);
    });
  }

  /* ── Smooth scroll for anchor links ────────────────────────────── */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 80 }, 600);
    }
  });

  /* ── AJAX global error handler ─────────────────────────────────── */
  $(document).ajaxError(function (event, xhr, settings) {
    console.error('AJAX Error:', settings.url, xhr.status, xhr.statusText);
  });

  /* ── Tooltip init (Bootstrap 5) ────────────────────────────────── */
  $('[data-bs-toggle="tooltip"]').each(function () {
    new bootstrap.Tooltip(this);
  });

  /* ── Auth Modal AJAX Handlers (User / Signup / Admin) ──────────── */
  function showModalAlert(selector, type, msg) {
    $(selector).removeClass('success error').addClass(type).text(msg).fadeIn(200);
    setTimeout(function() { $(selector).fadeOut(300); }, 4000);
  }

  // 1. User Login Form Submit
  $('#userLoginForm').on('submit', function (e) {
    e.preventDefault();
    const email = $('#mUserEmail').val();
    const pass  = $('#mUserPassword').val();
    if (!email || !pass) {
      showModalAlert('#userLoginAlert', 'error', 'Please fill in all fields.');
      return;
    }
    $('#mUserLoginBtn').prop('disabled', true).html('<span class="iraf-spinner"></span> Logging in…');
    $.ajax({
      url: '/iraf/api/auth.php?action=login',
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({ email, password: pass }),
      dataType: 'json',
      success: function (res) {
        if (res.success) {
          showModalAlert('#userLoginAlert', 'success', 'Login successful! Reloading…');
          setTimeout(function() { window.location.reload(); }, 800);
        } else {
          showModalAlert('#userLoginAlert', 'error', res.message || 'Login failed.');
        }
      },
      error: function () { showModalAlert('#userLoginAlert', 'error', 'Server error. Please try again.'); },
      complete: function () { $('#mUserLoginBtn').prop('disabled', false).html('Login as User <i class="fas fa-arrow-right ms-1"></i>'); }
    });
  });

  // 2. User Sign Up Form Submit
  $('#userSignupForm').on('submit', function (e) {
    e.preventDefault();
    const name  = $('#mSignupName').val();
    const email = $('#mSignupEmail').val();
    const pass  = $('#mSignupPassword').val();
    if (!name || !email || !pass) {
      showModalAlert('#userSignupAlert', 'error', 'All fields are required.');
      return;
    }
    if (pass.length < 6) {
      showModalAlert('#userSignupAlert', 'error', 'Password must be at least 6 characters.');
      return;
    }
    $('#mUserSignupBtn').prop('disabled', true).html('<span class="iraf-spinner"></span> Creating Account…');
    $.ajax({
      url: '/iraf/api/auth.php?action=register',
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({ name, email, password: pass }),
      dataType: 'json',
      success: function (res) {
        if (res.success) {
          showModalAlert('#userSignupAlert', 'success', 'Account created! Reloading…');
          setTimeout(function() { window.location.reload(); }, 800);
        } else {
          showModalAlert('#userSignupAlert', 'error', res.message || 'Registration failed.');
        }
      },
      error: function () { showModalAlert('#userSignupAlert', 'error', 'Server error. Please try again.'); },
      complete: function () { $('#mUserSignupBtn').prop('disabled', false).html('Create Account <i class="fas fa-check-circle ms-1"></i>'); }
    });
  });

  // 3. Admin Login Form Submit
  $('#adminLoginForm').on('submit', function (e) {
    e.preventDefault();
    const email = $('#mAdminEmail').val();
    const pass  = $('#mAdminPassword').val();
    if (!email || !pass) {
      showModalAlert('#adminLoginAlert', 'error', 'Please enter admin credentials.');
      return;
    }
    $('#mAdminLoginBtn').prop('disabled', true).html('<span class="iraf-spinner"></span> Verifying Admin…');
    $.ajax({
      url: '/iraf/api/auth.php?action=login',
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({ email, password: pass }),
      dataType: 'json',
      success: function (res) {
        if (res.success) {
          showModalAlert('#adminLoginAlert', 'success', 'Admin verified! Redirecting…');
          setTimeout(function() { window.location.href = '/iraf/?page=admin'; }, 800);
        } else {
          showModalAlert('#adminLoginAlert', 'error', res.message || 'Admin login failed.');
        }
      },
      error: function () { showModalAlert('#adminLoginAlert', 'error', 'Server error.'); },
      complete: function () { $('#mAdminLoginBtn').prop('disabled', false).html('Login as Administrator <i class="fas fa-lock ms-1"></i>'); }
    });
  });

});
