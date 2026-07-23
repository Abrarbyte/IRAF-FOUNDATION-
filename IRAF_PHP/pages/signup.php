<?php
$pageTitle = 'Sign Up — IRAF Foundation';
?>
<div class="page-banner"><div class="container-xl page-banner-content">
  <h1 class="section-title text-white">Create <span>Account</span></h1>
</div></div>

<section class="section-pad" style="background:var(--iraf-bg)">
<div class="container-xl"><div class="row justify-content-center">
<div class="col-lg-5 col-md-7">
<div class="iraf-card">
  <div class="text-center mb-4">
    <img src="<?= APP_URL ?>/assets/images/IRAF05.png" alt="IRAF" style="height:60px" />
    <h4 class="fw-800 mt-3">Join IRAF</h4>
    <p class="text-muted small">Create your donor account</p>
  </div>
  <div id="signupAlert" class="iraf-alert mb-3"></div>
  <form id="signupForm" class="iraf-form" novalidate>
    <div class="mb-3">
      <label class="form-label">Full Name</label>
      <input type="text" class="form-control" id="sName" placeholder="Your full name" required />
    </div>
    <div class="mb-3">
      <label class="form-label">Email Address</label>
      <input type="email" class="form-control" id="sEmail" placeholder="you@example.com" required />
    </div>
    <div class="mb-3">
      <label class="form-label">Password</label>
      <input type="password" class="form-control" id="sPassword" placeholder="Min. 6 characters" required />
    </div>
    <button type="submit" class="btn-iraf btn w-100" id="signupBtn">Create Account</button>
  </form>
  <div class="text-center mt-4">
    <p class="text-muted small">Already have an account? <a href="<?= APP_URL ?>/?page=login" style="color:var(--iraf-green)">Login</a></p>
  </div>
</div></div></div></div>
</section>

<script>
$(function(){
  $('#signupForm').on('submit', function(e){
    e.preventDefault();
    const name=$('#sName').val(), email=$('#sEmail').val(), pass=$('#sPassword').val();
    if(!name||!email||!pass){ showA('error','All fields required.'); return; }
    if(pass.length<6){ showA('error','Password must be at least 6 characters.'); return; }
    $('#signupBtn').prop('disabled',true).html('<span class="iraf-spinner"></span> Creating…');
    $.ajax({
      url:'<?= APP_URL ?>/api/auth.php?action=register',
      method:'POST', contentType:'application/json',
      data:JSON.stringify({name,email,password:pass}), dataType:'json',
      success:function(res){ if(res.success){ window.location.href='<?= APP_URL ?>/'; } else { showA('error',res.message||'Registration failed.'); }},
      error:function(){ showA('error','Server error.'); },
      complete:function(){ $('#signupBtn').prop('disabled',false).text('Create Account'); }
    });
  });
  function showA(t,m){ $('#signupAlert').removeClass('success error').addClass(t).text(m).fadeIn(200); setTimeout(()=>$('#signupAlert').fadeOut(300),4000); }
});
</script>
