# Queenswood Cottage

The hotel website runs on Laravel 10 and MySQL. Laravel serves the React interface and the same-origin API. The production frontend assets, original fonts, photos and hero video are included.

## Local setup on Windows with XAMPP

1. Start MySQL in XAMPP. Open phpMyAdmin and create an empty database named `queenswood_cottage`.
2. Open the extracted project directory in the VS Code terminal. Confirm `php -v` shows PHP 8.1 or newer and `composer -V` works. The PHP CLI needs PDO MySQL and the Laravel-required extensions, including Fileinfo, Mbstring and XML.
3. Run these commands in PowerShell.

   ```powershell
   composer install
   Copy-Item .env.example .env
   php artisan key:generate
   ```

4. Open `.env` and set your database details and admin credentials. A default local XAMPP setup may use the values below. Replace the example admin email and password before use.

   ```dotenv
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=queenswood_cottage
   DB_USERNAME=root
   DB_PASSWORD=
   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD="replace-with-a-strong-password"
   ```

5. Create the tables and demo rooms, expose uploaded media, and start the app.

   ```powershell
   php artisan migrate --seed
   php artisan storage:link
   php artisan serve
   ```

   Open [the website](http://127.0.0.1:8000) and [the admin dashboard](http://127.0.0.1:8000/admin). Sign in with the values from `.env`. Demo rooms can be edited or deleted in the dashboard.

## Editing the frontend

React source lives in `resources/src`. After editing JSX or CSS, run `npm ci` and `npm run build` in the project root to refresh `public/build`. For hot reload, keep `php artisan serve` running and run `npm run dev` in a separate terminal.

## Media and deployment

- Set the hosting document root to the Laravel `public` directory. Upload `public/build` and the bundled media, set `APP_URL` to the HTTPS site URL, and set `APP_ENV=production` and `APP_DEBUG=false`.
- Run `php artisan storage:link` on the server. For 25 MB uploads set PHP's `upload_max_filesize` to at least `25M` and `post_max_size` to at least `32M`. Apply matching limits on the web server if required.
- Laravel's migrations create a fresh database. The source ZIP contained a Supabase schema and demo data. Live Supabase records and bucket files require a separate export. Preserve UUIDs when importing records, convert room feature arrays to JSON, and import rooms before bookings.
- Google reviews are curated in the dashboard. Booking submissions create pending requests and admins update their status in the dashboard.
- Laravel 10 is past its security support window. Review framework support before deploying the site publicly.
