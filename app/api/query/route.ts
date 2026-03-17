import { query } from '../../lib/db';

type InvoiceRow = {
  id: string;
  customer_id: string;
  amount: number;
  status: 'pending' | 'paid';
  date: string;
};

export async function GET() {
  try {
    const invoices = await query<InvoiceRow[]>(
      `SELECT id, customer_id, amount, status, date
       FROM invoices
       ORDER BY date DESC`,
    );

    return Response.json({ data: invoices });
  } catch {
    return Response.json({ error: 'Failed to fetch invoices.' }, { status: 500 });
  }
}
