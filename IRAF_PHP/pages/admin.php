<?php
// Admin page — require login in production
// if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== 'admin') {
//     header('Location: ' . APP_URL . '/?page=login'); exit;
// }
$pageTitle = 'Admin Dashboard — IRAF Foundation';
$extraCSS  = '<link rel="stylesheet" href="' . APP_URL . '/assets/css/admin.css" />';
$extraJS   = '<script src="' . APP_URL . '/assets/js/admin.js"></script>';
?>

<div class="page-banner">
  <div class="container-xl page-banner-content">
    <h1 class="section-title text-white mb-1">Admin <span>Dashboard</span></h1>
    <p class="text-white-50 mb-0">IRAF Foundation — MySQL Powered via PDO + AJAX</p>
  </div>
</div>

<section class="section-pad" style="background:var(--iraf-bg)">
  <div class="container-xl">

    <!-- Stats Cards (AJAX loaded) -->
    <div class="row g-4 mb-5" id="statsRow">
      <div class="col-md-4">
        <div class="admin-stat-card">
          <div class="stat-icon" style="background:rgba(0,153,117,.12)"><i class="fas fa-hand-holding-heart" style="color:var(--iraf-green)"></i></div>
          <div><div class="stat-val" id="statTotal">—</div><div class="stat-lbl">Total Donations</div></div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="admin-stat-card">
          <div class="stat-icon" style="background:rgba(59,130,246,.12)"><i class="fas fa-rupee-sign" style="color:#3b82f6"></i></div>
          <div><div class="stat-val" id="statAmount">—</div><div class="stat-lbl">Total Amount Raised</div></div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="admin-stat-card">
          <div class="stat-icon" style="background:rgba(245,158,11,.12)"><i class="fas fa-calendar-day" style="color:#f59e0b"></i></div>
          <div><div class="stat-val" id="statToday">—</div><div class="stat-lbl">Donations Today</div></div>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="admin-tabs mb-4">
      <button class="admin-tab active" data-tab="donations">💝 Donations</button>
      <button class="admin-tab" data-tab="users">👥 Users</button>
    </div>

    <!-- Donations Tab -->
    <div id="tab-donations" class="admin-tab-content">
      <div class="admin-table-card">
        <div class="d-flex align-items-center justify-content-between gap-3 mb-4 flex-wrap">
          <h5 class="fw-800 mb-0">All Donations</h5>
          <div class="d-flex gap-2">
            <!-- AJAX live search -->
            <div class="search-wrap">
              <i class="fas fa-search"></i>
              <input type="text" id="donationSearch" class="admin-search" placeholder="Search name, email, receipt…" />
            </div>
            <button class="btn-iraf btn btn-sm" id="refreshDonations">
              <i class="fas fa-sync-alt"></i>
            </button>
          </div>
        </div>

        <div id="donationsTableWrap" class="table-responsive">
          <div class="text-center py-4"><div class="iraf-spinner" style="border-color:rgba(0,0,0,.15);border-top-color:var(--iraf-green)"></div> Loading…</div>
        </div>

        <!-- Pagination -->
        <div class="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
          <small class="text-muted" id="paginationInfo">Showing — records</small>
          <div class="d-flex gap-2" id="paginationBtns"></div>
        </div>
      </div>
    </div>

    <!-- Users Tab -->
    <div id="tab-users" class="admin-tab-content" style="display:none">
      <div class="admin-table-card">
        <div class="d-flex align-items-center justify-content-between gap-3 mb-4">
          <h5 class="fw-800 mb-0">All Users</h5>
          <div class="search-wrap">
            <i class="fas fa-search"></i>
            <input type="text" id="userSearch" class="admin-search" placeholder="Search users…" />
          </div>
        </div>
        <div id="usersTableWrap" class="table-responsive">
          <div class="text-center py-4"><div class="iraf-spinner" style="border-color:rgba(0,0,0,.15);border-top-color:var(--iraf-green)"></div> Loading…</div>
        </div>
      </div>
    </div>

  </div>
</section>
