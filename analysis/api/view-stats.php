<?php
require_once __DIR__ . '/env.php';

$correct_password = env_value('STATS_DASHBOARD_PASSWORD', '');

if ($correct_password === '') {
    http_response_code(500);
    echo 'Dashboard password is not configured. Set STATS_DASHBOARD_PASSWORD in environment variables.';
    exit();
}

session_start();

// Handle logout
if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: view-stats.php');
    exit();
}

// Check if already logged in
if (!isset($_SESSION['authenticated'])) {
    // Handle login
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['password'])) {
        if ($_POST['password'] === $correct_password) {
            $_SESSION['authenticated'] = true;
        } else {
            $error = 'Incorrect password';
        }
    }

    // Show login form if not authenticated
    if (!isset($_SESSION['authenticated'])) {
        ?>
        <!DOCTYPE html>
        <html>
        <head>
            <title>Facialysis Stats - Login</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                }
                .login-box {
                    background: white;
                    padding: 40px;
                    border-radius: 10px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
                    text-align: center;
                    max-width: 300px;
                }
                h1 { color: #1e293b; margin-bottom: 20px; }
                input[type="password"] {
                    width: 100%;
                    padding: 12px;
                    border: 2px solid #e2e8f0;
                    border-radius: 5px;
                    font-size: 16px;
                    margin-bottom: 15px;
                }
                button {
                    background: #c0a062;
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 5px;
                    font-size: 16px;
                    cursor: pointer;
                    width: 100%;
                }
                button:hover { background: #a88a52; }
                .error { color: #dc2626; margin-bottom: 15px; }
            </style>
        </head>
        <body>
            <div class="login-box">
                <h1>Facialysis Stats</h1>
                <?php if (isset($error)): ?>
                    <p class="error"><?php echo $error; ?></p>
                <?php endif; ?>
                <form method="POST">
                    <input type="password" name="password" placeholder="Enter password" required autofocus>
                    <button type="submit">Login</button>
                </form>
            </div>
        </body>
        </html>
        <?php
        exit();
    }
}

// Authenticated - show stats
$logFile = __DIR__ . '/../logs/purchases.log';

// Read log file
$purchases = [];
$totalRevenue = 0;
$last24h = 0;
$now = time();

if (file_exists($logFile)) {
    $lines = file($logFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

    foreach ($lines as $line) {
        // Parse log entry
        if (preg_match('/\[(.*?)\] Email: (.*?) \| Archetype: (.*?) \| Price: \$([\d.]+) \| IP: (.*)/', $line, $matches)) {
            $timestamp = strtotime($matches[1]);
            $purchase = [
                'datetime' => $matches[1],
                'email' => $matches[2],
                'archetype' => $matches[3],
                'price' => floatval($matches[4]),
                'ip' => $matches[5],
                'timestamp' => $timestamp
            ];

            $purchases[] = $purchase;
            $totalRevenue += $purchase['price'];

            // Count last 24 hours
            if ($now - $timestamp <= 86400) {
                $last24h++;
            }
        }
    }
}

// Reverse to show newest first
$purchases = array_reverse($purchases);
$totalSales = count($purchases);

?>
<!DOCTYPE html>
<html>
<head>
    <title>Facialysis Sales Stats</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: Arial, sans-serif;
            background: #f1f5f9;
            padding: 20px;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        header {
            background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
            color: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        h1 { font-size: 32px; }
        .logout {
            background: #c0a062;
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            text-decoration: none;
            font-size: 14px;
        }
        .logout:hover { background: #a88a52; }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .stat-box {
            background: white;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .stat-label {
            color: #64748b;
            font-size: 14px;
            margin-bottom: 10px;
        }
        .stat-value {
            color: #1e293b;
            font-size: 36px;
            font-weight: bold;
        }
        .stat-value.gold { color: #c0a062; }
        .recent-purchases {
            background: white;
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h2 {
            color: #1e293b;
            margin-bottom: 20px;
            font-size: 24px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #e2e8f0;
        }
        th {
            background: #f8fafc;
            color: #475569;
            font-weight: 600;
        }
        tr:hover { background: #f8fafc; }
        .no-data {
            text-align: center;
            padding: 40px;
            color: #94a3b8;
        }
        .refresh {
            background: #3b82f6;
            color: white;
            padding: 10px 20px;
            border-radius: 5px;
            text-decoration: none;
            font-size: 14px;
            margin-left: 10px;
        }
        .refresh:hover { background: #2563eb; }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>Facialysis Sales Dashboard</h1>
            <div>
                <a href="?refresh=1" class="refresh">Refresh</a>
                <a href="?logout=1" class="logout">Logout</a>
            </div>
        </header>

        <div class="stats-grid">
            <div class="stat-box">
                <div class="stat-label">Total Sales</div>
                <div class="stat-value"><?php echo $totalSales; ?></div>
            </div>

            <div class="stat-box">
                <div class="stat-label">Total Revenue</div>
                <div class="stat-value gold">$<?php echo number_format($totalRevenue, 2); ?></div>
            </div>

            <div class="stat-box">
                <div class="stat-label">Last 24 Hours</div>
                <div class="stat-value"><?php echo $last24h; ?> sales</div>
            </div>

            <div class="stat-box">
                <div class="stat-label">Average Order</div>
                <div class="stat-value">$<?php echo $totalSales > 0 ? number_format($totalRevenue / $totalSales, 2) : '0.00'; ?></div>
            </div>
        </div>

        <div class="recent-purchases">
            <h2>Recent Purchases</h2>
            <?php if (empty($purchases)): ?>
                <div class="no-data">No purchases yet. They will appear here once customers start buying!</div>
            <?php else: ?>
                <table>
                    <thead>
                        <tr>
                            <th>Date & Time</th>
                            <th>Email</th>
                            <th>Archetype</th>
                            <th>Price</th>
                            <th>IP Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach (array_slice($purchases, 0, 50) as $purchase): ?>
                            <tr>
                                <td><?php echo $purchase['datetime']; ?></td>
                                <td><?php echo htmlspecialchars($purchase['email']); ?></td>
                                <td><?php echo htmlspecialchars($purchase['archetype']); ?></td>
                                <td>$<?php echo number_format($purchase['price'], 2); ?></td>
                                <td><?php echo $purchase['ip']; ?></td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
                <?php if (count($purchases) > 50): ?>
                    <p style="margin-top: 20px; color: #64748b; text-align: center;">
                        Showing 50 most recent purchases (<?php echo count($purchases); ?> total)
                    </p>
                <?php endif; ?>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>
