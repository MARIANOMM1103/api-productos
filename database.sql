-- Base de datos para la práctica MySQL + Express
SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS tienda CHARACTER SET utf8mb4;
USE tienda;

DROP TABLE IF EXISTS productos;
DROP TABLE IF EXISTS categorias;

CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10, 2) NOT NULL,
  categoria_id INT NOT NULL,
  FOREIGN KEY (categoria_id)
    REFERENCES categorias(id)
);

-- Datos de prueba (con lista de columnas, porque la tabla también tiene id)
INSERT INTO categorias (nombre)
VALUES ('Bebidas'), ('Snacks');

INSERT INTO productos (nombre, precio, categoria_id)
VALUES ('Café', 35.00, 1), ('Galletas', 22.50, 2);
