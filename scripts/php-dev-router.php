<?php
/**
 * Router para el servidor embebido de PHP en desarrollo:
 *   php -S 127.0.0.1:8090 -t public scripts/php-dev-router.php
 * En producción Apache usa public/.htaccess. Nunca se despliega como ruta pública.
 */
declare(strict_types=1);

$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$root = getenv('PATTERN_TEST_ROOT') ?: __DIR__ . '/../public';
$prefix = getenv('PATTERN_TEST_PREFIX') ?: '/';

if (preg_match('#(?:^|/)api/shares/([0-9A-Za-z]{16})$#', $uri, $m)) {
    $_GET['id'] = $m[1];
    $_SERVER['SCRIPT_NAME'] = $prefix . 'api/index.php';
    require $root . '/api/index.php';
    return true;
}
if (preg_match('#(?:^|/)api/shares/?$#', $uri)) {
    $_SERVER['SCRIPT_NAME'] = $prefix . 'api/index.php';
    require $root . '/api/index.php';
    return true;
}
if (preg_match('#(?:^|/)s/([0-9A-Za-z]{16})/preview\.jpg$#', $uri, $m)) {
    $_GET['id'] = $m[1];
    $_SERVER['SCRIPT_NAME'] = $prefix . 's/preview.php';
    require $root . '/s/preview.php';
    return true;
}
if (preg_match('#(?:^|/)s/([0-9A-Za-z]{16})/?$#', $uri, $m)) {
    $_GET['id'] = $m[1];
    $_SERVER['SCRIPT_NAME'] = $prefix . 's/index.php';
    require $root . '/s/index.php';
    return true;
}
return false;
