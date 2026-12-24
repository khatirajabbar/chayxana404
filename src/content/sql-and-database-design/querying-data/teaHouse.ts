// The database of the tea house for the last four SQL lessons.
// xezri has no phone and never ordered anything, nobody ordered sherbet, and nobody knows whose order 4 is.
export const guests = `CREATE TABLE guests (id integer PRIMARY KEY, name text NOT NULL, phone text UNIQUE);
INSERT INTO guests VALUES (1, 'kamran', '050 111'), (2, 'dolma', '055 222'), (3, 'nergiz', '070 333'), (4, 'xezri', NULL);`

export const drinks = `CREATE TABLE drinks (id integer PRIMARY KEY, name text NOT NULL, price numeric(5, 2));
INSERT INTO drinks VALUES (1, 'tea', 2), (2, 'coffee', 4.5), (3, 'cocoa', 3.5), (4, 'sherbet', 3);`

export const orders = `CREATE TABLE orders (id integer PRIMARY KEY, guest_id integer REFERENCES guests (id), drink_id integer REFERENCES drinks (id), glasses integer NOT NULL CHECK (glasses > 0));
INSERT INTO orders VALUES (1, 1, 1, 2), (2, 2, 3, 1), (3, 1, 2, 1), (4, NULL, 1, 3);`

export const teaHouse = [guests, drinks, orders].join('\n')

// The same rows for the pictures.
export const guestRows = [['1', 'kamran'], ['2', 'dolma'], ['3', 'nergiz'], ['4', 'xezri']]
export const phoneRows = [['kamran', '050 111'], ['dolma', '055 222'], ['nergiz', '070 333'], ['xezri', 'NULL']]
export const drinkRows = [['tea', '2.00'], ['coffee', '4.50'], ['cocoa', '3.50'], ['sherbet', '3.00']]
