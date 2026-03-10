-- Schema bootstrap for local development and testing environments.
CREATE TABLE IF NOT EXISTS users (
	id SERIAL PRIMARY KEY,
	first_name VARCHAR(100) NOT NULL,
	last_name VARCHAR(100) NOT NULL,
	age INTEGER NOT NULL CHECK (age >= 0)
);


