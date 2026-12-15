import PropTypes from "prop-types";
import CustomPieChart from "./CustomPieChart.jsx";
import { addThousandsSeparator } from "../util/util.js";

const FinanceOverview = ({
  totalBalance = 0,
  totalIncome = 0,
  totalExpense = 0,
}) => {
  const COLORS = ["#15803D", "#B91C1C"];

  const balanceData = [
    {
      name: "Total Income",
      amount: Math.max(0, Number(totalIncome) || 0),
    },
    {
      name: "Total Expenses",
      amount: Math.max(0, Number(totalExpense) || 0),
    },
  ];

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Financial Overview</h5>
      </div>

      {totalIncome === 0 && totalExpense === 0 ? (
        <div className="flex items-center justify-center h-[380px]">
          <p className="text-gray-400">
            No financial transactions available yet.
          </p>
        </div>
      ) : (
        <CustomPieChart
          data={balanceData}
          label="Total Balance"
          totalAmount={`₹${addThousandsSeparator(totalBalance)}`}
          colors={COLORS}
          showTextAnchor
        />
      )}
    </div>
  );
};

FinanceOverview.propTypes = {
  totalBalance: PropTypes.number,
  totalIncome: PropTypes.number,
  totalExpense: PropTypes.number,
};

export default FinanceOverview;
