import moment from "moment";
import {Download, Mail} from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard.jsx";
import Pagination from "./Pagination.jsx";
import usePagination from "../hooks/usePagination.js";

const PAGE_SIZE = 10;

const ExpenseList = ({ transactions, onDelete, onEdit, onDownload, onEmail }) => {
    const {pageItems, page, totalPages, setPage} = usePagination(transactions, PAGE_SIZE);

    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg">All Expenses</h5>
                <div className="flex items-center justify-end gap-2">
                    <button className="card-btn" onClick={onEmail}>
                        <Mail size={15} className="text-base" /> Email
                    </button>
                    <button className="card-btn" onClick={onDownload}>
                        <Download size={15} className="text-base" /> Download
                    </button>
                </div>
            </div>

            {transactions?.length === 0 && (
                <p className="text-gray-500 mt-4">No expenses added this month yet.</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2">
                {pageItems.map((expense) => (
                    <TransactionInfoCard
                        key={expense.id}
                        title={expense.name}
                        icon={expense.icon}
                        date={moment(expense.date).format("Do MMM YYYY")}
                        amount={expense.amount}
                        type="expense"
                        onEdit={() => onEdit(expense)}
                        onDelete={() => onDelete(expense.id)}
                    />
                ))}
            </div>

            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
    );
};

export default ExpenseList;
