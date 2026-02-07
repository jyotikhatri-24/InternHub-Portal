<?php
/**
 * InternHub Backend API - PHP Example
 * Usage: api.php?endpoint=login
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration
$host = 'localhost';
$dbname = 'internhub_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];
$request = json_decode(file_get_contents('php://input'), true);
$endpoint = $_GET['endpoint'] ?? '';

// LOGIN
if ($endpoint === 'login' && $method === 'POST') {
    $email = $request['email'] ?? '';
    $password = $request['password'] ?? '';
    $role = $request['role'] ?? 'intern';
    
    if (empty($email) || empty($password)) {
        echo json_encode(['success' => false, 'message' => 'Email and password required']);
        exit();
    }
    
    try {
        if ($role === 'admin') {
            $stmt = $pdo->prepare("SELECT * FROM admins WHERE email = ?");
            $stmt->execute([$email]);
            $admin = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($admin && password_verify($password, $admin['password'])) {
                unset($admin['password']);
                echo json_encode(['success' => true, 'user' => array_merge($admin, ['role' => 'admin'])]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
            }
        } else {
            $stmt = $pdo->prepare("SELECT * FROM interns WHERE email = ?");
            $stmt->execute([$email]);
            $intern = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($intern && password_verify($password, $intern['password'])) {
                unset($intern['password']);
                echo json_encode(['success' => true, 'user' => array_merge($intern, ['role' => 'intern'])]);
            } else {
                echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
            }
        }
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Login failed']);
    }
}

// REGISTER
else if ($endpoint === 'register' && $method === 'POST') {
    $firstName = $request['firstName'] ?? '';
    $lastName = $request['lastName'] ?? '';
    $email = $request['email'] ?? '';
    $password = $request['password'] ?? '';
    
    if (empty($firstName) || empty($email) || empty($password)) {
        echo json_encode(['success' => false, 'message' => 'Required fields missing']);
        exit();
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Invalid email']);
        exit();
    }
    
    try {
        $stmt = $pdo->prepare("SELECT id FROM interns WHERE email = ?");
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            echo json_encode(['success' => false, 'message' => 'Email already registered']);
            exit();
        }
        
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        
        $stmt = $pdo->prepare("
            INSERT INTO interns (first_name, last_name, email, password, join_date)
            VALUES (?, ?, ?, ?, NOW())
        ");
        
        $stmt->execute([$firstName, $lastName, $email, $hashedPassword]);
        
        echo json_encode(['success' => true, 'message' => 'Registration successful']);
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Registration failed']);
    }
}

else {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Endpoint not found']);
}
?>
