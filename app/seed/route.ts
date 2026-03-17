import bcrypt from 'bcrypt';
import { pool } from '../lib/db';
import { invoices, customers, revenue, users } from '../lib/placeholder-data';

async function seedUsers() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id CHAR(36) NOT NULL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  const insertedUsers = await Promise.all(
    users.map(async (user) => {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      return pool.query(
        `INSERT INTO users (id, name, email, password)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id`,
        [user.id, user.name, user.email, hashedPassword],
      );
    }),
  );

  return insertedUsers;
}

async function seedInvoices() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS invoices (
      id CHAR(36) NOT NULL PRIMARY KEY,
      customer_id CHAR(36) NOT NULL,
      amount INT NOT NULL,
      status ENUM('pending', 'paid') NOT NULL,
      date DATE NOT NULL,
      UNIQUE KEY uniq_invoice (customer_id, amount, status, date),
      CONSTRAINT fk_invoices_customer
        FOREIGN KEY (customer_id) REFERENCES customers(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  const insertedInvoices = await Promise.all(
    invoices.map((invoice) =>
      pool.query(
        `INSERT INTO invoices (id, customer_id, amount, status, date)
         VALUES (UUID(), ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id`,
        [invoice.customer_id, invoice.amount, invoice.status, invoice.date],
      ),
    ),
  );

  return insertedInvoices;
}

async function seedCustomers() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS customers (
      id CHAR(36) NOT NULL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      image_url VARCHAR(255) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  const insertedCustomers = await Promise.all(
    customers.map((customer) =>
      pool.query(
        `INSERT INTO customers (id, name, email, image_url)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id`,
        [customer.id, customer.name, customer.email, customer.image_url],
      ),
    ),
  );

  return insertedCustomers;
}

async function seedRevenue() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS revenue (
      month VARCHAR(4) NOT NULL PRIMARY KEY,
      revenue INT NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  const insertedRevenue = await Promise.all(
    revenue.map((rev) =>
      pool.query(
        `INSERT INTO revenue (month, revenue)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE month = month`,
        [rev.month, rev.revenue],
      ),
    ),
  );

  return insertedRevenue;
}

export async function GET() {
  try {
    await seedUsers();
    await seedCustomers();
    await seedInvoices();
    await seedRevenue();

    return Response.json({ message: 'Database seeded successfully' });
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
