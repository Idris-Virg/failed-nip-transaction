const express = require("express");
const router = express.Router();
const pool = require("../db");

router.get("/all", async (_req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tbltransactionloghistory");
    res.json({ count: result.rows.length, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database query failed" });
  }
});

router.get("/", async (req, res) => {
  const { SessionID, PaymentReference, AccountNumber, SummitBankAccountNumber } = req.query;

  const filters = [];
  const values = [];

  if (SessionID) { values.push(SessionID); filters.push(`sessionid = $${values.length}`); }
  if (PaymentReference) { values.push(PaymentReference); filters.push(`paymentreference = $${values.length}`); }
  if (AccountNumber) { values.push(AccountNumber); filters.push(`accountnumber = $${values.length}`); }
  if (SummitBankAccountNumber) { values.push(SummitBankAccountNumber); filters.push(`summitbankaccountnumber = $${values.length}`); }

  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";

  try {
    const result = await pool.query(`SELECT * FROM tbltransactionloghistory ${where}`, values);
    res.json({ count: result.rows.length, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Query failed" });
  }
});

router.post("/", async (req, res) => {
  const { SessionID, PaymentReference, AccountNumber, SummitBankAccountNumber } = req.body;

  const filters = [];
  const values = [];

  if (SessionID) { values.push(SessionID); filters.push(`sessionid = $${values.length}`); }
  if (PaymentReference) { values.push(PaymentReference); filters.push(`paymentreference = $${values.length}`); }
  if (AccountNumber) { values.push(AccountNumber); filters.push(`accountnumber = $${values.length}`); }
  if (SummitBankAccountNumber) { values.push(SummitBankAccountNumber); filters.push(`summitbankaccountnumber = $${values.length}`); }

  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";

  try {
    const result = await pool.query(`SELECT * FROM tbltransactionloghistory ${where}`, values);
    if (result.rows.length === 0) {
      return res.json({ message: "No matching transactions found", data: [] });
    }
    res.json({ message: "Transactions found", data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database query failed" });
  }
});

module.exports = router;
