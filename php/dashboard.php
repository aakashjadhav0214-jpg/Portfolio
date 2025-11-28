<?php
// dashboard.php  (NO LOGIN / NO SESSION)

require_once "db.php";

// Retrieve messages
$result = $conn->query("SELECT * FROM messages ORDER BY created_at DESC");

// Dashboard stats
$stats = [
    "total_messages" => 0,
    "with_usn"       => 0,
    "without_usn"    => 0
];

while ($row = $result->fetch_assoc()) {
    $stats["total_messages"]++;
    if (!empty($row["usn"])) {
        $stats["with_usn"]++;
    } else {
        $stats["without_usn"]++;
    }
}

// reset pointer for display
$result->data_seek(0);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Dashboard - Portfolio Messages</title>
</head>
<body>
  <h1>Admin Dashboard</h1>

  <h2>Message Statistics</h2>
  <ul>
    <li>Total Messages: <?php echo $stats["total_messages"]; ?></li>
    <li>Messages with USN: <?php echo $stats["with_usn"]; ?></li>
    <li>Messages without USN: <?php echo $stats["without_usn"]; ?></li>
  </ul>

  <h2>All Messages</h2>
  <table border="1" cellpadding="6" cellspacing="0">
    <tr>
      <th>ID</th><th>Name</th><th>Email</th><th>Subject</th><th>USN</th><th>Time</th>
    </tr>
    <?php while ($row = $result->fetch_assoc()) { ?>
      <tr>
        <td><?php echo $row["id"]; ?></td>
        <td><?php echo htmlspecialchars($row["name"]); ?></td>
        <td><?php echo htmlspecialchars($row["email"]); ?></td>
        <td><?php echo htmlspecialchars($row["subject"]); ?></td>
        <td><?php echo htmlspecialchars($row["usn"]); ?></td>
        <td><?php echo $row["created_at"]; ?></td>
      </tr>
    <?php } ?>
  </table>
</body>
</html>