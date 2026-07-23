<?php
$pageTitle = 'Contact Us — IRAF Foundation';
?>
<div class="page-banner"><div class="container-xl page-banner-content">
  <nav aria-label="breadcrumb" class="breadcrumb-iraf"><ol class="breadcrumb mb-3">
    <li class="breadcrumb-item"><a href="<?= APP_URL ?>/">Home</a></li>
    <li class="breadcrumb-item active">Contact Us</li>
  </ol></nav>
  <h1 class="section-title text-white">Contact <span>IRAF</span></h1>
  <p class="text-white-50">We would love to hear from you.</p>
</div></div>
<section class="section-pad"><div class="container-xl"><div class="row g-5">
  <div class="col-lg-6 fade-in-up">
    <div class="section-tag">Get In Touch</div>
    <h2 class="section-title">Contact <span>IRAF</span></h2>
    <div class="iraf-divider"></div>
    <ul class="list-unstyled mt-4" style="line-height:2.2">
      <li><i class="fas fa-envelope me-2" style="color:var(--iraf-green)"></i>info@iraffoundation.org</li>
      <li><i class="fas fa-globe me-2" style="color:var(--iraf-green)"></i>www.iraffoundation.org</li>
      <li><i class="fas fa-map-marker-alt me-2" style="color:var(--iraf-green)"></i>India</li>
    </ul>
  </div>
  <div class="col-lg-6 fade-in-up">
    <div class="iraf-card">
      <div id="contactAlert" class="iraf-alert mb-3"></div>
      <form id="contactForm" class="iraf-form">
        <div class="mb-3"><label class="form-label">Name</label><input type="text" class="form-control" id="cName" required /></div>
        <div class="mb-3"><label class="form-label">Email</label><input type="email" class="form-control" id="cEmail" required /></div>
        <div class="mb-3"><label class="form-label">Message</label><textarea class="form-control" id="cMsg" rows="4" required></textarea></div>
        <button type="submit" class="btn-iraf btn w-100">Send Message <i class="fas fa-paper-plane ms-2"></i></button>
      </form>
    </div>
  </div>
</div></div></section>
<script>
$(function(){
  $('#contactForm').on('submit',function(e){
    e.preventDefault();
    const name=$('#cName').val(),email=$('#cEmail').val(),msg=$('#cMsg').val();
    if(!name||!email||!msg){$('#contactAlert').removeClass('success error').addClass('error').text('Please fill all fields.').fadeIn(200);return;}
    $.ajax({url:'<?= APP_URL ?>/api/contact.php',method:'POST',contentType:'application/json',data:JSON.stringify({name,email,message:msg}),dataType:'json',
      success:function(r){$('#contactAlert').removeClass('success error').addClass(r.success?'success':'error').text(r.message).fadeIn(200);if(r.success)this.reset();},
      error:function(){$('#contactAlert').addClass('error').text('Server error.').fadeIn(200);}
    });
  });
});
</script>
