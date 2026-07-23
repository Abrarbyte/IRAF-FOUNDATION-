<?php
$pageTitle = 'Login — IRAF Foundation';
$extraCSS  = '';
?>
<div class="page-banner"><div class="container-xl page-banner-content">
  <h1 class="section-title text-white">Member <span>Login</span></h1>
</div></div>

<section class="section-pad" style="background:var(--iraf-bg)">
<div class="container-xl"><div class="row justify-content-center">
<div class="col-lg-5 col-md-7">
<div class="iraf-card">
  <div class="text-center mb-4">
    <img src="<?= APP_URL ?>/assets/images/IRAF05.png" alt="IRAF Logo" style="height:60px" />
    <h4 class="fw-800 mt-3">Welcome Back</h4>
    <p class="text-muted small">Sign in to your IRAF account</p>
  </div>
  <div id="loginAlert" class="iraf-alert mb-3"></div>
  <form id="loginForm" class="iraf-form" novalidate>
    <div class="mb-3">
      <label class="form-label">Email Address</label>
      <input type="email" class="form-control" id="lEmail" placeholder="you@example.com" required />
    </div>
    <div class="mb-3">
      <label class="form-label">Password</label>
      <input type="password" class="form-control" id="lPassword" placeholder="Your password" required />
    </div>
    <button type="submit" class="btn-iraf btn w-100" id="loginBtn">Login</button>
  </form>
  <div class="text-center mt-4">
    <p class="text-muted small">Don't have an account? <a href="<?= APP_URL ?>/?page=signup" class="text-decoration-underline" style="color:var(--iraf-green)">Sign Up</a></p>
  </div>
</div>
</div></div></div>
</section>

<script>
$(function(){
  $('#loginForm').on('submit', function(e){
    e.preventDefault();
    const email = $('#lEmail').val(), pass = $('#lPassword').val();
    if(!email||!pass){ showAlert('#loginAlert','error','Please fill all fields.'); return; }
    $('#loginBtn').prop('disabled',true).html('<span class="iraf-spinner"></span> Logging in…');
    $.ajax({
      url: '<?= APP_URL ?>/api/auth.php?action=login',
      method: 'POST', contentType: 'application/json',
      data: JSON.stringify({email, password: pass}), dataType: 'json',
      success: function(res){
        if(res.success){ window.location.href = '<?= APP_URL ?>/'; }
        else { showAlert('#loginAlert','error', res.message || 'Login failed.'); }
      },
      error: function(){ showAlert('#loginAlert','error','Server error. Please try again.'); },
      complete: function(){ $('#loginBtn').prop('disabled',false).text('Login'); }
    });
  });
  function showAlert(sel,type,msg){ $(sel).removeClass('success error').addClass(type).text(msg).fadeIn(200); setTimeout(()=>$(sel).fadeOut(300),4000); }
});
</script>
