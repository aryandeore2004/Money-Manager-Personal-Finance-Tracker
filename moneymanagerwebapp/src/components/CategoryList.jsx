import {Layers2, Pencil, Trash2} from "lucide-react";
import Pagination from "./Pagination.jsx";
import usePagination from "../hooks/usePagination.js";

const PAGE_SIZE = 12;

const CategoryList = ({categories, onEditCategory, onDeleteCategory}) => {
    const {pageItems, page, totalPages, setPage} = usePagination(categories, PAGE_SIZE);

    return (
        <div className="card p-4">
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold">Category Sources</h4>
            </div>

            {/* Category list */}
            {categories.length === 0 ? (
                <p className="text-gray-500">
                    No categories added yet. Add some to get started!
                </p>
            ): (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {pageItems.map((category) => (
                        <div
                            key={category.id}
                            className="group relative flex items-center gap-4 p-3 rounded-lg hover:bg-gray-100/60">
                            {/* Icon/Emoji disply*/}
                            <div className="w-12 h-12 flex items-center justify-center text-xl text-gray-800 bg-gray-100 rounded-full">
                                {category.icon ? (
                                    <span className="text-2xl">
                                        <img src={category.icon} alt={category.name} className="h-5 w-5" />
                                    </span>
                                ): (
                                    <Layers2 className="text-purple-800" size={24} />
                                )}
                            </div>

                            {/* Category Details*/}
                            <div className="flex-1 flex items-center justify-between">
                                {/* Category name and type*/}
                                <div>
                                    <p className="text-sm text-gray-700 font-medium">
                                        {category.name}
                                    </p>
                                    <p className="text-sm text-gray-400 mt-1 capitalize">
                                        {category.type}
                                    </p>
                                </div>
                                {/* Action buttons: always visible on touch screens, on hover for desktop */}
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        title="Edit"
                                        onClick={() => onEditCategory(category)}
                                        className="text-gray-400 hover:text-blue-500 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer">
                                        <Pencil size={18} />
                                    </button>
                                    <button
                                        type="button"
                                        title="Delete"
                                        onClick={() => onDeleteCategory(category)}
                                        className="text-gray-400 hover:text-red-800 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            )}

            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
    );
}

export default CategoryList;
