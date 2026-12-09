CREATE TABLE IF NOT EXISTS products (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price INT NOT NULL
);

INSERT INTO products (id, name, price) VALUES
(1, 'keyboard', 150000),
(2, 'mouse', 75000)
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    price = VALUES(price);
