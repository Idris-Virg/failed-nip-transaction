const mockTransactions = [
  {
    transactionid: 1,
    sessionid: "ABC123",
    paymentreference: "REF001",
    accountnumber: "1234567890",
    summitbankaccountnumber: "0987654321",
    reason: "Insufficient funds",
    createdat: "2025-08-25T10:00:00Z"
  },
  
  {
    transactionid: 2,
    sessionid: "XYZ456",
    paymentreference: "REF002",
    accountnumber: "2223334445",
    summitbankaccountnumber: "1112223334",
    reason: "Invalid account",
    createdat: "2025-08-25T11:30:00Z"
  }
];

exports.getFailedTransactions = async (req, res) => {
  try {
    res.json(mockTransactions);
  } catch (err) {
    console.error("Error fetching transactions:", err);
    res.status(500).json({ error: "Server error" });
  }
};
