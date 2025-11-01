import { sql } from "../config/db.js";

export async function getTransactionsByUserId(req, res) {

    try {
        const { userId } = req.params;
        const transactions = await sql`
      SELECT * FROM transactions WHERE user_id = ${userId} ORDER BY created_at DESC`;
        res.status(200).json(transactions);
    } catch (error) {
        console.error("Error getting the transactions: ", error);
        res.status(500).json({ message: "Internal server error" });
    }

}

export async function deleteTransactionById(req, res) {

    try {
        const { id } = req.params;

        if (isNaN(parseInt(id))) {
            res.status(400).json({ message: "Invalid transaction id" });
        }

        const result = await sql`
          DELETE FROM transactions WHERE id = ${id} RETURNING *
        `;

        if (result.length === 0) {
            res.status(404).json({ message: "Transaction not found" })
        }
        res.status(200).json({ message: "Transaction deleted successfully" });

    } catch (error) {
        console.error("Error deleting the transaction: ", error);
        res.status(500).json({ message: "Internal server error" });
    }

}

export async function createTransaction (req, res) {
  try {
    const { amount, category, title, user_id } = req.body;
    if (amount === undefined || !category || !title || !user_id) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const transaction = await sql`
    INSERT INTO transactions (user_id, title, amount, category) 
    VALUES (${user_id}, ${title}, ${amount}, ${category})
    RETURNING *;
    `
    console.log(transaction);
    res.status(201).json(transaction[0]);

  } catch (error) {
    console.error("Error creating transaction: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getSummaryByUserId (req,res) {
  try {
    const {userId} = req.params;

    const balanceResult = await  sql`
      SELECT COALESCE(SUM(amount),0) AS balance FROM transactions WHERE user_id = ${userId}
    `

    const incomeResult = await sql`
      SELECT COALESCE(SUM(amount),0) AS income FROM transactions 
      WHERE user_id = ${userId} AND amount > 0
    `

     const expensesResult = await sql`
      SELECT COALESCE(SUM(amount),0) AS expenses FROM transactions 
      WHERE user_id = ${userId} AND amount < 0
    `

    res.status(200).json({
      balance: balanceResult[0].balance,
      income: incomeResult[0].income,
      expenses: expensesResult[0].expenses
    })

  } catch (error) {
    console.error("Error getting the summary: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
}