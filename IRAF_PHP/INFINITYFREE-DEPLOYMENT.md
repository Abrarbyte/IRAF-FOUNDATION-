# Deploying IRAF Foundation to InfinityFree

## 1. Upload files
- Use File Manager or FTP to upload all files into `public_html` (root directory).
- Ensure `index.php` is in `public_html`.
- Keep folder structure: `api/`, `assets/`, `config/`, `includes/`, `pages/`.

## 2. Rewrite rules are ready
The `.htaccess` uses `RewriteBase /` which is already InfinityFree-compatible.
No additional configuration needed for URL rewriting.

## 3. Create the database
- In InfinityFree Control Panel, go to **MySQL Databases**.
- Create a database (it will auto-prefix with `if0_your_username_`).
- Create a database user and password.
- Open **phpMyAdmin** and import `database_setup.sql` into your database.

## 4. Configure environment
- Copy `.env.example` to `.env`.
- Update with InfinityFree database credentials:
  ```env
  APP_URL=https://yourdomain.infinityfree.com
  APP_ENV=production
  DB_HOST=localhost
  DB_USER=if0_your_username
  DB_PASS=your_db_password
  DB_NAME=if0_your_username_iraf
  ```
- Keep `.env` out of version control (already in `.gitignore`).

## 5. Enable required PHP extensions
- InfinityFree supports PHP 7.4+ and all required extensions:
  - `pdo_mysql` ✓
  - `openssl` ✓
  - `mbstring` ✓

## 6. HTTPS is enabled by default
- InfinityFree provides free SSL certificates.
- All traffic is auto-redirected to HTTPS.
- No additional configuration needed.

## 7. Production checklist
- Set `APP_ENV=production` in `.env`.
- Verify `display_errors` is disabled.
- Test all pages, forms, and API endpoints.
- Check database connectivity.
- Test login, contact form, and donation flows.

## FTP/File Manager Upload
1. Use FTP client (FileZilla, etc.) or Control Panel File Manager.
2. Connect to your InfinityFree FTP account.
3. Navigate to `public_html`.
4. Upload all files (excluding `.env`, `.git/`).
5. Confirm `index.php`, `.htaccess`, and folders are in place.

## Troubleshooting
- **404 errors**: Ensure `.htaccess` is uploaded and mod_rewrite is enabled (default on InfinityFree).
- **Database connection fails**: Check database credentials in `.env`.
- **Blank page**: Check error logs in Control Panel > Logs.
- **Permission denied**: InfinityFree handles permissions automatically; contact support if issues persist.
