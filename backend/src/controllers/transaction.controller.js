import Transaction from "../models/transaction.model.js";

export const addTransaction = async (req, res) => {
  try {
    const { type, description, amount, date } = req.body;

    if (!type || !amount || !date) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const transaction = await Transaction.create({
      user: req.user.userId,
      type,
      description,
      amount,
      date
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: "Failed to add transaction" });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const userId = req.user.userId;

    const {
      type,
      startDate,
      endDate,
      minAmount,
      maxAmount,
      sortBy = "date",
      order = "desc",
      page = 1,
      limit = 5
    } = req.query;

    const query = { user: userId };

    if (type) query.type = type;

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    if (minAmount || maxAmount) {
      query.amount = {};
      if (minAmount) query.amount.$gte = Number(minAmount);
      if (maxAmount) query.amount.$lte = Number(maxAmount);
    }

    const sortOrder = order === "asc" ? 1 : -1;

    const transactions = await Transaction.find(query)
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Transaction.countDocuments(query);
    const totalPages = Math.max(1, Math.ceil(total / limit));

    res.json({
      transactions,
      total,
      page: Number(page),
    totalPages
  });

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch transactions" });
  }
};
// UPDATE transaction
export const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, description, amount, date } = req.body;

    const transaction = await Transaction.findOne({
      _id: id,
      user: req.user.userId
    });

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    transaction.type = type ?? transaction.type;
    transaction.description = description ?? transaction.description;
    transaction.amount = amount ?? transaction.amount;
    transaction.date = date ?? transaction.date;

    await transaction.save();

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: "Failed to update transaction" });
  }
};

// DELETE transaction
export const deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findOneAndDelete({
      _id: id,
      user: req.user.userId
    });

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.json({ message: "Transaction deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete transaction" });
  }
};
