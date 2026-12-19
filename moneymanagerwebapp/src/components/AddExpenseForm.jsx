import {useEffect, useState} from "react";
import EmojiPickerPopup from "./EmojiPickerPopup.jsx";
import Input from "./Input.jsx";
import {LoaderCircle} from "lucide-react";

// Used for both adding and editing. Pass initialData + isEditing to edit an existing expense.
const AddExpenseForm = ({onAddExpense, categories, initialData, isEditing}) => {
    const [expense, setExpense] = useState({
        name: initialData?.name ?? '',
        amount: initialData?.amount ?? '',
        date: initialData?.date ?? '',
        icon: initialData?.icon ?? '',
        categoryId: initialData?.categoryId ?? ''
    })
    const [loading, setLoading] = useState(false);

    const categoryOptions = categories.map(category => ({
        value: category.id,
        label: category.name
    }))

    const handleChange = (key, value) => {
        setExpense({...expense, [key]: value});
    }

    const handleSubmit = async () => {
        setLoading(true);
        try {
            await onAddExpense(expense);
        }finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (categories.length > 0 && !expense.categoryId) {
            setExpense((prev) => ({...prev, categoryId: categories[0].id}))
        }
    }, [categories, expense.categoryId]);

    return (
        <div>
            <EmojiPickerPopup
                icon={expense.icon}
                onSelect={(selectedIcon) => handleChange('icon', selectedIcon)}
            />

            <Input
                value={expense.name}
                onChange={({target}) => handleChange('name', target.value)}
                label="Expense Name"
                placeholder="e.g., Electricity, Wifi"
                type="text"
            />

            <Input
                label="Category"
                value={expense.categoryId}
                onChange={({target}) => handleChange('categoryId', target.value)}
                isSelect={true}
                options={categoryOptions}
            />

            <Input
                value={expense.amount}
                onChange={({target}) => handleChange('amount', target.value)}
                label="Amount"
                placeholder="e.g., 150.00"
                type="number"
            />

            <Input
                value={expense.date}
                onChange={({target}) => handleChange('date', target.value)}
                label="Date"
                placeholder=""
                type="date"
            />

            <div className="flex justify-end mt-6">
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="add-btn add-btn-fill">
                    {loading ? (
                        <>
                            <LoaderCircle className="w-4 h-4 animate-spin"/>
                            {isEditing ? "Updating..." : "Adding..."}
                        </>
                    ): (
                        <>
                            {isEditing ? "Update Expense" : "Add Expense"}
                        </>
                    )}
                </button>
            </div>
        </div>
    )
}

export default AddExpenseForm;
