<!-- ═══ AUTH MODAL POPUP (USER / ADMIN LOGIN & SIGNUP) ═══════════════════════ -->
<div class="modal fade" id="authModal" tabindex="-1" aria-labelledby="authModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
      
      <!-- Modal Header -->
      <div class="modal-header border-0 text-white p-4 position-relative" style="background: linear-gradient(135deg, #0a1628, #009975) !important;">
        <div class="d-flex align-items-center gap-3">
          <img src="<?= APP_URL ?>/assets/images/IRAF05.png" alt="IRAF Logo" style="height: 44px;" />
          <div>
            <h5 class="modal-title fw-800 text-white mb-0" id="authModalLabel">Welcome to IRAF</h5>
            <small class="text-white-50">Humanitarian NGO — Please Login or Sign Up</small>
          </div>
        </div>
        <button type="button" class="btn-close btn-close-white position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>

      <!-- Modal Body -->
      <div class="modal-body p-4">
        <!-- Auth Type Tabs -->
        <ul class="nav nav-pills nav-justified mb-4 p-1 rounded-3" id="authTab" role="tablist" style="background: #f1f5f9;">
          <li class="nav-item" role="presentation">
            <button class="nav-link active fw-700 py-2 rounded-3" id="user-login-tab" data-bs-toggle="pill" data-bs-target="#user-login-pane" type="button" role="tab">
              <i class="fas fa-user me-1"></i> User Login
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button class="nav-link fw-700 py-2 rounded-3" id="user-signup-tab" data-bs-toggle="pill" data-bs-target="#user-signup-pane" type="button" role="tab">
              <i class="fas fa-user-plus me-1"></i> Sign Up
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button class="nav-link fw-700 py-2 rounded-3" id="admin-login-tab" data-bs-toggle="pill" data-bs-target="#admin-login-pane" type="button" role="tab">
              <i class="fas fa-user-shield me-1"></i> Admin Login
            </button>
          </li>
        </ul>

        <!-- Tab Content -->
        <div class="tab-content" id="authTabContent">

          <!-- 1. User Login Pane -->
          <div class="tab-pane fade show active" id="user-login-pane" role="tabpanel">
            <div id="userLoginAlert" class="iraf-alert mb-3"></div>
            <form id="userLoginForm" class="iraf-form" novalidate>
              <div class="mb-3">
                <label class="form-label">User Email Address</label>
                <input type="email" class="form-control" id="mUserEmail" placeholder="you@example.com" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Password</label>
                <input type="password" class="form-control" id="mUserPassword" placeholder="Your password" required />
              </div>
              <button type="submit" class="btn-iraf btn w-100 py-2" id="mUserLoginBtn">
                Login as User <i class="fas fa-arrow-right ms-1"></i>
              </button>
            </form>
          </div>

          <!-- 2. User Signup Pane -->
          <div class="tab-pane fade" id="user-signup-pane" role="tabpanel">
            <div id="userSignupAlert" class="iraf-alert mb-3"></div>
            <form id="userSignupForm" class="iraf-form" novalidate>
              <div class="mb-3">
                <label class="form-label">Full Name</label>
                <input type="text" class="form-control" id="mSignupName" placeholder="Your full name" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Email Address</label>
                <input type="email" class="form-control" id="mSignupEmail" placeholder="you@example.com" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Password</label>
                <input type="password" class="form-control" id="mSignupPassword" placeholder="Min 6 characters" required />
              </div>
              <button type="submit" class="btn-iraf btn w-100 py-2" id="mUserSignupBtn">
                Create Account <i class="fas fa-check-circle ms-1"></i>
              </button>
            </form>
          </div>

          <!-- 3. Admin Login Pane -->
          <div class="tab-pane fade" id="admin-login-pane" role="tabpanel">
            <div id="adminLoginAlert" class="iraf-alert mb-3"></div>
            <form id="adminLoginForm" class="iraf-form" novalidate>
              <div class="mb-3">
                <label class="form-label">Admin Email Address</label>
                <input type="email" class="form-control" id="mAdminEmail" placeholder="admin@iraf.org" value="admin@iraf.org" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Admin Password</label>
                <input type="password" class="form-control" id="mAdminPassword" placeholder="Admin password" value="Admin@1234" required />
              </div>
              <div class="form-text text-muted mb-3 small">
                Default Admin credentials: <code>admin@iraf.org</code> / <code>Admin@1234</code>
              </div>
              <button type="submit" class="btn btn-dark w-100 py-2 rounded-pill fw-700" id="mAdminLoginBtn" style="background:#0a1628">
                Login as Administrator <i class="fas fa-lock ms-1"></i>
              </button>
            </form>
          </div>

        </div>
      </div>

    </div>
  </div>
</div>

<?php if (empty($_SESSION['user'])): ?>
<script>
document.addEventListener('DOMContentLoaded', function () {
  // Automatically open auth popup modal when site opens if user is not logged in
  var modalEl = document.getElementById('authModal');
  if (modalEl) {
    var modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
});
</script>
<?php endif; ?>
