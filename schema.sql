-- Student Admin System schema
CREATE DATABASE IF NOT EXISTS student_admin
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE student_admin;

CREATE TABLE IF NOT EXISTS students (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(160) NOT NULL UNIQUE,
  roll_number   VARCHAR(40)  NOT NULL UNIQUE,
  course        VARCHAR(120) NOT NULL,
  year          VARCHAR(40)  NOT NULL,
  phone         VARCHAR(30),
  status        ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;
