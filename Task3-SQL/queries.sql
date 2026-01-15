
-- Task 3: Data Processing - SQL Queries

-- Buat table employee
CREATE TABLE employee (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    position VARCHAR(100),
    join_date DATE,
    release_date DATE,
    year_of_experience DECIMAL(4,1),
    salary DECIMAL(10,2)
);

-- Insert data awal sesuai tabel soal
INSERT INTO employee (name, position, join_date, release_date, year_of_experience, salary) VALUES
('Jacky', 'Solution Architect', '2018-07-25', '2022-07-25', 8, 150),
('John', 'Assistant Manager', '2016-02-02', '2021-02-02', 12, 155),
('Alano', 'Manager', '2010-11-09', NULL, 14, 175),
('Aaron', 'Engineer', '2021-08-16', '2022-08-16', 1, 80),
('Allen', 'Engineer', '2024-06-06', NULL, 4, 75),
('Peter', 'Team Leader', '2020-01-09', NULL, 3, 85);

-- SOAL 1: Tambahkan employee Albert
INSERT INTO employee (name, position, join_date, year_of_experience, salary) 
VALUES ('Albert', 'Engineer', '2024-01-24', 2.5, 50);

-- SOAL 2: Update salary engineer jadi $85
UPDATE employee 
SET salary = 85 
WHERE position = 'Engineer';

-- SOAL 3: Hitung total salary tahun 2021
SELECT SUM(salary) AS total_salary_2021
FROM employee
WHERE join_date <= '2021-12-31'
AND (release_date IS NULL OR release_date >= '2021-01-01');

-- SOAL 4: Top 3 employee dengan experience terbanyak
SELECT name, position, year_of_experience
FROM employee
ORDER BY year_of_experience DESC
LIMIT 3;

-- SOAL 5: Subquery engineer dengan experience <= 3 tahun
SELECT * FROM employee
WHERE position = 'Engineer'
AND year_of_experience IN (
    SELECT year_of_experience 
    FROM employee 
    WHERE year_of_experience <= 3
);