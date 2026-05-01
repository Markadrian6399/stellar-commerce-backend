import { query } from "../config/database";

export interface Order {
  id: string;
  on_chain_id: string;
  merchant_id: string;
  buyer_address: string;
  token_address: string;
  amount_stroops: string;
  status: "pending" | "released" | "refunded" | "disputed";
  timeout_at: Date;
  created_at: Date;
  updated_at: Date;
  tx_hash_pay?: string;
  tx_hash_settle?: string;
  notes?: string;
}

export class OrderModel {
  static async create(order: Partial<Order>): Promise<Order> {
    const result = await query<Order>(
      `INSERT INTO orders (
        on_chain_id, merchant_id, buyer_address, token_address,
        amount_stroops, status, timeout_at, tx_hash_pay, notes
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
      [
        order.on_chain_id,
        order.merchant_id,
        order.buyer_address,
        order.token_address,
        order.amount_stroops,
        order.status || "pending",
        order.timeout_at,
        order.tx_hash_pay,
        order.notes,
      ]
    );
    return result[0];
  }

  static async findById(id: string): Promise<Order | null> {
    const result = await query<Order>(
      "SELECT * FROM orders WHERE id = $1",
      [id]
    );
    return result[0] || null;
  }

  static async findByOnChainId(
    merchantId: string,
    onChainId: string
  ): Promise<Order | null> {
    const result = await query<Order>(
      "SELECT * FROM orders WHERE merchant_id = $1 AND on_chain_id = $2",
      [merchantId, onChainId]
    );
    return result[0] || null;
  }

  static async findByMerchant(merchantId: string): Promise<Order[]> {
    return query<Order>(
      "SELECT * FROM orders WHERE merchant_id = $1 ORDER BY created_at DESC",
      [merchantId]
    );
  }

  static async findByBuyer(buyerAddress: string): Promise<Order[]> {
    return query<Order>(
      "SELECT * FROM orders WHERE buyer_address = $1 ORDER BY created_at DESC",
      [buyerAddress]
    );
  }

  static async updateStatus(
    id: string,
    status: Order["status"],
    txHash?: string
  ): Promise<Order> {
    const result = await query<Order>(
      `UPDATE orders 
       SET status = $1, tx_hash_settle = $2, updated_at = NOW()
       WHERE id = $3
       RETURNING *`,
      [status, txHash, id]
    );
    return result[0];
  }

  static async getPendingOrders(): Promise<Order[]> {
    return query<Order>(
      "SELECT * FROM orders WHERE status = 'pending' ORDER BY created_at DESC"
    );
  }
}
