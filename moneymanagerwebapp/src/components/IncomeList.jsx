import {Download, LoaderCircle, Mail} from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard.jsx";
import Pagination from "./Pagination.jsx";
import usePagination from "../hooks/usePagination.js";
import moment from "moment";
import {useState} from "react";

const PAGE_SIZE = 10;

const IncomeList = ({transactions, onDelete, onEdit, onDownload, onEmail}) => {
    const [action, setAction] = useState(""); // "", "email" or "download"
    const {pageItems, page, totalPages, setPage} = usePagination(transactions, PAGE_SIZE);

    const run = async (name, fn) => {
        setAction(name);
        try {
            await fn();
        }finally {
            setAction("");
        }
    }

    return (
        <div className="card">
            <div className="flex items-center justify-between">
                <h5 className="text-lg">Income Sources</h5>
                <div className="flex items-center justify-end gap-2">
                    <button disabled={action !== ""} className="card-btn" onClick={() => run("email", onEmail)}>
                        {action === "email" ? (
                            <>
                                <LoaderCircle className="w-4 h-4 animate-spin"/>
                                Emailing...
                            </>
                        ): (
                            <>
                                <Mail size={15} className="text-base" />
                                Email
                            </>
                        )}
                    </button>
                    <button disabled={action !== ""} className="card-btn" onClick={() => run("download", onDownload)}>
                        {action === "download" ? (
                            <>
                                <LoaderCircle className="w-4 h-4 animate-spin"/>
                                Downloading...
                            </>
                        ): (
                            <>
                                <Download size={15} className="text-base" />
                                Download
                            </>
                        )}
                    </button>
                </div>
            </div>

            {transactions?.length === 0 && (
                <p className="text-gray-500 mt-4">No income added this month yet.</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2">
                {pageItems.map((income) => (
                    <TransactionInfoCard
                        key={income.id}
                        title={income.name}
                        icon={income.icon}
                        date={moment(income.date).format('Do MMM YYYY')}
                        amount={income.amount}
                        type="income"
                        onEdit={() => onEdit(income)}
                        onDelete={() => onDelete(income.id)}
                    />
                ))}
            </div>

            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
    )
}

export default IncomeList;
