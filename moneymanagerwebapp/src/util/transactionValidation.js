// Local date as YYYY-MM-DD (toISOString() uses UTC and wrongly rejects "today" early in the morning in India)
const getTodayLocal = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

// Shared by add and edit of income/expense. Returns an error message, or null if valid.
export const validateTransaction = ({ name, amount, date, categoryId }) => {
  if (!name || !name.trim()) return "Please enter a name";
  if (!categoryId) return "Please select a category";
  if (!amount || isNaN(amount) || Number(amount) <= 0) {
    return "Amount should be a valid number greater than 0";
  }
  if (!date) return "Please select a date";
  if (date > getTodayLocal()) return "Date cannot be in the future";
  return null;
};
