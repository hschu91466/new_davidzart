<?php

declare(strict_types=1);

/*
 * SHOP MODULE LOADER
 * Loaded once from bootstrap.php. If any shop file is missing, the
 * error is logged and the shop stays closed; the rest of the site
 * keeps working.
 */

$shopFiles = [
    __DIR__ . '/models/OrderModel.php',
    __DIR__ . '/models/OrderItemModel.php',
    __DIR__ . '/models/ShopSettingModel.php',
    __DIR__ . '/services/PaymentService.php',
    __DIR__ . '/ShopFields.php',
    __DIR__ . '/controllers/OrderController.php',
    __DIR__ . '/controllers/ShopSettingsController.php',
];

$shopMissing = [];

foreach ($shopFiles as $shopFile) {
    if (is_file($shopFile)) {
        require_once $shopFile;
    } else {
        $shopMissing[] = basename($shopFile);
    }
}

if ($shopMissing) {
    error_log('Shop module: missing ' . implode(', ', $shopMissing) . ' (shop disabled)');
}

define('SHOP_READY', empty($shopMissing));

/*
 * Master switch from .env: is the shop allowed on this site at all?
 */
function shop_allowed(): bool
{
    return SHOP_READY && ($_ENV['SHOP_ENABLED'] ?? 'false') === 'true';
}

/*
 * The database connection the shop uses for its settings.
 */
function shop_pdo(?PDO $set = null): ?PDO
{
    static $pdo = null;

    if ($set !== null) {
        $pdo = $set;
    }

    return $pdo;
}

/*
 * Can visitors buy right now? Requires the .env master switch and
 * the admin's store open setting. Read once per request.
 */
function shop_enabled(): bool
{
    static $enabled = null;

    if ($enabled !== null) {
        return $enabled;
    }

    $enabled = false;

    if (!shop_allowed() || !shop_pdo()) {
        return $enabled;
    }

    try {
        $enabled = ShopSettingModel::get(shop_pdo(), 'store_open') === '1';
    } catch (Throwable $e) {
        // Settings table missing or unreadable: keep the store closed
    }

    return $enabled;
}

/*
 * Item types this site sells, from items.php.
 */
function shop_item_types(): array
{
    static $types = null;

    if ($types === null) {
        $file = __DIR__ . '/items.php';
        $types = (SHOP_READY && is_file($file)) ? require $file : [];
    }

    return $types;
}

shop_pdo($pdo ?? null);

unset($shopFiles, $shopFile, $shopMissing);
