<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="<?= htmlspecialchars($pageMeta ?? '') ?>" />
  <title><?= htmlspecialchars($pageTitle ?? APP_NAME) ?></title>

  <!-- Bootstrap 5 -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
  <!-- Font Awesome -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
  <!-- Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <!-- Main CSS -->
  <link rel="stylesheet" href="<?= APP_URL ?>/assets/css/main.css" />
  <!-- Page-specific CSS injected by each page -->
  <?php if (!empty($extraCSS)) echo $extraCSS; ?>

  <link rel="icon" type="image/png" href="<?= APP_URL ?>/assets/images/IRAF05.png" />
</head>
<body>

<!-- ═══ NAVBAR ═══════════════════════════════════════════════════════════════ -->
<nav class="navbar navbar-expand-lg iraf-navbar sticky-top">
  <div class="container-xl">

    <!-- Logo -->
    <a class="navbar-brand iraf-brand" href="<?= APP_URL ?>/">
      <img src="<?= APP_URL ?>/assets/images/IRAF05.png" alt="IRAF Logo" class="iraf-logo" />
      <span class="brand-name d-none d-md-inline">IRAF Foundation</span>
    </a>

    <!-- Hamburger -->
    <button class="navbar-toggler iraf-toggler" type="button"
            data-bs-toggle="collapse" data-bs-target="#irafNav"
            aria-controls="irafNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="toggler-line"></span>
      <span class="toggler-line"></span>
      <span class="toggler-line"></span>
    </button>

    <!-- Nav Links -->
    <div class="collapse navbar-collapse" id="irafNav">
      <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">

        <li class="nav-item">
          <a class="nav-link iraf-link" href="<?= APP_URL ?>/">Home</a>
        </li>

        <!-- About Dropdown -->
        <li class="nav-item dropdown">
          <a class="nav-link iraf-link dropdown-toggle" href="<?= APP_URL ?>/?page=about"
             data-bs-toggle="dropdown">About Us</a>
          <ul class="dropdown-menu iraf-dropdown">
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=introduction">Introduction to IRAF</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=mission">Our Mission</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=vision">Our Vision &amp; Story</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=people">Our People</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=values">Strategic Values</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=certificates">Certificates &amp; License</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=contact">Contact</a></li>
          </ul>
        </li>

        <!-- Areas of Impact Dropdown -->
        <li class="nav-item dropdown">
          <a class="nav-link iraf-link dropdown-toggle" href="<?= APP_URL ?>/?page=areas-of-impact"
             data-bs-toggle="dropdown">Areas of Impact</a>
          <ul class="dropdown-menu iraf-dropdown">
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=education">Education</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=health">Health</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=environment">Environment</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=development">Development</a></li>
          </ul>
        </li>

        <li class="nav-item">
          <a class="nav-link iraf-link" href="<?= APP_URL ?>/?page=our-project">Our Project</a>
        </li>

        <!-- Media Dropdown -->
        <li class="nav-item dropdown">
          <a class="nav-link iraf-link dropdown-toggle" href="<?= APP_URL ?>/?page=media"
             data-bs-toggle="dropdown">Media</a>
          <ul class="dropdown-menu iraf-dropdown">
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=blog">Blog</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=news">News</a></li>
            <li><a class="dropdown-item" href="<?= APP_URL ?>/?page=publications">Publications</a></li>
          </ul>
        </li>

        <!-- Donate Button -->
        <li class="nav-item ms-lg-2">
          <a class="btn iraf-donate-btn" href="<?= APP_URL ?>/?page=donate">
            DONATE <i class="fa fa-heart ms-1"></i>
          </a>
        </li>

        <!-- Auth -->
        <?php if (!empty($_SESSION['user'])): ?>
          <li class="nav-item ms-lg-1">
            <a class="nav-link iraf-link" href="<?= APP_URL ?>/api/auth.php?action=logout">
              <i class="fa fa-user me-1"></i><?= htmlspecialchars($_SESSION['user']['name']) ?> | Logout
            </a>
          </li>
        <?php else: ?>
          <li class="nav-item ms-lg-1">
            <button class="nav-link iraf-link btn bg-transparent border-0" data-bs-toggle="modal" data-bs-target="#authModal" onclick="$('#user-login-tab').tab('show')">Login</button>
          </li>
          <li class="nav-item">
            <button class="nav-link iraf-link btn bg-transparent border-0" data-bs-toggle="modal" data-bs-target="#authModal" onclick="$('#user-signup-tab').tab('show')">Sign Up</button>
          </li>
        <?php endif; ?>

      </ul>
    </div>
  </div>
</nav>
<!-- ═══ END NAVBAR ══════════════════════════════════════════════════════════ -->

<main id="main-content">
