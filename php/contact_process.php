<?php
// php/contact_process.php
session_start();
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name    = trim($_POST["name"] ?? "");
    $email   = trim($_POST["email"] ?? "");
    $subject = trim($_POST["subject"] ?? "");
    $message = trim($_POST["message"] ?? "");
    $usn     = trim($_POST["usn"] ?? "");

    // Basic server-side validation
    if ($name === "" || $email === "" || $subject === "" || $message === "") {
        die("Required fields missing.");
    }

    $stmt = $conn->prepare("INSERT INTO messages (name, email, subject, message, usn) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssss", $name, $email, $subject, $message, $usn);
    $stmt->execute();
    $stmt->close();

    // Session example
    $_SESSION["last_contact_name"] = $name;

    // Cookie example: store theme preference or visit
    setcookie("portfolio_visited", "yes", time() + (86400 * 30), "/"); // 30 days

    header("Location: ../index.html#contact");
    exit;
} else {
    echo "Invalid request.";
}
