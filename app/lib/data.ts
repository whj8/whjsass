import {
  CustomerField,
  CustomersTableType,
  InvoiceForm,
  InvoicesTable,
  LatestInvoiceRaw,
  Revenue,
} from './definitions';
import { query } from './db';
import { formatCurrency } from './utils';

export async function fetchRevenue() {
  try {
    // Artificially delay a response for demo purposes.
    // Don't do this in production :)

    // console.log('Fetching revenue data...');
    // await new Promise((resolve) => setTimeout(resolve, 3000));

    const data = await query<Revenue[]>('SELECT month, revenue FROM revenue');

    // console.log('Data fetch completed after 3 seconds.');

    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch revenue data.');
  }
}

export async function fetchLatestInvoices() {
  try {
    const data = await query<LatestInvoiceRaw[]>(
      `SELECT invoices.amount, customers.name, customers.image_url, customers.email, invoices.id
       FROM invoices
       JOIN customers ON invoices.customer_id = customers.id
       ORDER BY invoices.date DESC
       LIMIT 5`,
    );

    const latestInvoices = data.map((invoice) => ({
      ...invoice,
      amount: formatCurrency(invoice.amount),
    }));
    return latestInvoices;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch the latest invoices.');
  }
}

export async function fetchCardData() {
  try {
    // You can probably combine these into a single SQL query
    // However, we are intentionally splitting them to demonstrate
    // how to initialize multiple queries in parallel with JS.
    const invoiceCountPromise = query<Array<{ count: number | string }>>(
      'SELECT COUNT(*) AS count FROM invoices',
    );
    const customerCountPromise = query<Array<{ count: number | string }>>(
      'SELECT COUNT(*) AS count FROM customers',
    );
    const invoiceStatusPromise = query<
      Array<{ paid: number | string | null; pending: number | string | null }>
    >(
      `SELECT
         SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid,
         SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS pending
       FROM invoices`,
    );

    const data = await Promise.all([
      invoiceCountPromise,
      customerCountPromise,
      invoiceStatusPromise,
    ]);

    const numberOfInvoices = Number(data[0][0]?.count ?? 0);
    const numberOfCustomers = Number(data[1][0]?.count ?? 0);
    const totalPaidInvoices = formatCurrency(Number(data[2][0]?.paid ?? 0));
    const totalPendingInvoices = formatCurrency(Number(data[2][0]?.pending ?? 0));

    return {
      numberOfCustomers,
      numberOfInvoices,
      totalPaidInvoices,
      totalPendingInvoices,
    };
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch card data.');
  }
}

const ITEMS_PER_PAGE = 6;
export async function fetchFilteredInvoices(searchQuery: string, currentPage: number) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;
  const likeQuery = `%${searchQuery}%`;

  try {
    const invoices = await query<InvoicesTable[]>(
      `SELECT
         invoices.id,
         invoices.amount,
         invoices.date,
         invoices.status,
         customers.name,
         customers.email,
         customers.image_url
       FROM invoices
       JOIN customers ON invoices.customer_id = customers.id
       WHERE
         customers.name LIKE ? OR
         customers.email LIKE ? OR
         CAST(invoices.amount AS CHAR) LIKE ? OR
         CAST(invoices.date AS CHAR) LIKE ? OR
         invoices.status LIKE ?
       ORDER BY invoices.date DESC
       LIMIT ? OFFSET ?`,
      [likeQuery, likeQuery, likeQuery, likeQuery, likeQuery, ITEMS_PER_PAGE, offset],
    );

    return invoices;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoices.');
  }
}

export async function fetchInvoicesPages(searchQuery: string) {
  const likeQuery = `%${searchQuery}%`;

  try {
    const data = await query<Array<{ count: number | string }>>(
      `SELECT COUNT(*) AS count
       FROM invoices
       JOIN customers ON invoices.customer_id = customers.id
       WHERE
         customers.name LIKE ? OR
         customers.email LIKE ? OR
         CAST(invoices.amount AS CHAR) LIKE ? OR
         CAST(invoices.date AS CHAR) LIKE ? OR
         invoices.status LIKE ?`,
      [likeQuery, likeQuery, likeQuery, likeQuery, likeQuery],
    );

    const totalPages = Math.ceil(Number(data[0]?.count ?? 0) / ITEMS_PER_PAGE);
    return totalPages;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total number of invoices.');
  }
}

export async function fetchInvoiceById(id: string) {
  try {
    const data = await query<InvoiceForm[]>(
      `SELECT
         invoices.id,
         invoices.customer_id,
         invoices.amount,
         invoices.status
       FROM invoices
       WHERE invoices.id = ?`,
      [id],
    );

    const invoice = data.map((invoice) => ({
      ...invoice,
      // Convert amount from cents to dollars
      amount: invoice.amount / 100,
    }));

    return invoice[0];
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch invoice.');
  }
}

export async function fetchCustomers() {
  try {
    const customers = await query<CustomerField[]>(
      `SELECT
         id,
         name
       FROM customers
       ORDER BY name ASC`,
    );

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchFilteredCustomers(searchQuery: string) {
  const likeQuery = `%${searchQuery}%`;

  try {
    const data = await query<CustomersTableType[]>(
      `SELECT
         customers.id,
         customers.name,
         customers.email,
         customers.image_url,
         COUNT(invoices.id) AS total_invoices,
         SUM(CASE WHEN invoices.status = 'pending' THEN invoices.amount ELSE 0 END) AS total_pending,
         SUM(CASE WHEN invoices.status = 'paid' THEN invoices.amount ELSE 0 END) AS total_paid
       FROM customers
       LEFT JOIN invoices ON customers.id = invoices.customer_id
       WHERE
         customers.name LIKE ? OR
         customers.email LIKE ?
       GROUP BY customers.id, customers.name, customers.email, customers.image_url
       ORDER BY customers.name ASC`,
      [likeQuery, likeQuery],
    );

    const customers = data.map((customer) => ({
      ...customer,
      total_invoices: Number(customer.total_invoices ?? 0),
      total_pending: formatCurrency(Number(customer.total_pending ?? 0)),
      total_paid: formatCurrency(Number(customer.total_paid ?? 0)),
    }));

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch customer table.');
  }
}
