<?php

$db_path = __DIR__ . '/../portfolio.db';
try {
    $db = new PDO("sqlite:$db_path");
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $db->exec("
        CREATE TABLE IF NOT EXISTS contactos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            email TEXT NOT NULL,
            mensaje TEXT NOT NULL
        )
    ");


    $nombre = trim($_POST['nombre'] ?? '');
    $email = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
    $mensaje = trim($_POST['mensaje'] ?? '');

    if (empty($nombre) || empty($mensaje) || !$email) {
        throw new Exception("Datos inválidos. Verifica el formulario.");
    }


    $stmt = $db->prepare("INSERT INTO contactos (nombre, email, mensaje) VALUES (:nombre, :email, :mensaje)");
    $stmt->bindParam(':nombre', $nombre);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':mensaje', $mensaje);
    
    if ($stmt->execute()) {
        header('Location: http://localhost/git/portfolio-first-mobile/index.html');
        $stmt->pepare()->finalize();
    } else {
        throw new Exception("Error al ejecutar la consulta.");
    }

} catch (PDOException $e) {
    die("Error de base de datos: " . $e->getMessage());
} catch (Exception $e) {
    die("Error: " . $e->getMessage());
}
?>