import { useMemo, useState } from "react";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    X,
    Wallet,
    Check,
    ChevronDown,
} from "lucide-react";

interface Taxpayer {
    id: number;
    full_name: string;
    tax_code: string;
}

interface Deduction {
    id: number;
    taxpayer_id: number;
    deduction_type: string;
    amount: number;
    deduction_date: string;
    description: string;
}

interface DeductionFormData {
    taxpayer_id: string;
    deduction_type: string;
    amount: string;
    deduction_date: string;
    description: string;
}

const INITIAL_FORM_DATA: DeductionFormData = {
    taxpayer_id: "",
    deduction_type: "",
    amount: "",
    deduction_date: "",
    description: "",
};

const DEDUCTION_TYPES = [
    "Personal Deduction",
    "Dependent Deduction",
    "Insurance",
    "Charitable Contribution",
    "Other",
];

function Deductions() {
    // Danh sách người nộp thuế mẫu
    const [taxpayers] = useState<Taxpayer[]>([
        {
            id: 1,
            full_name: "Nguyen Van An",
            tax_code: "TAX001",
        },
        {
            id: 2,
            full_name: "Tran Thi Binh",
            tax_code: "TAX002",
        },
        {
            id: 3,
            full_name: "Le Van Cuong",
            tax_code: "TAX003",
        },
    ]);

    // Danh sách khoản giảm trừ mẫu
    const [deductions, setDeductions] = useState<Deduction[]>([
        {
            id: 1,
            taxpayer_id: 1,
            deduction_type: "Personal Deduction",
            amount: 155000000,
            deduction_date: "2026-01-01",
            description: "Annual personal deduction",
        },
        {
            id: 2,
            taxpayer_id: 1,
            deduction_type: "Insurance",
            amount: 18000000,
            deduction_date: "2026-01-31",
            description: "Compulsory insurance contributions",
        },
        {
            id: 3,
            taxpayer_id: 2,
            deduction_type: "Dependent Deduction",
            amount: 62000000,
            deduction_date: "2026-01-01",
            description: "Dependent deduction",
        },
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formData, setFormData] =
        useState<DeductionFormData>(INITIAL_FORM_DATA);

    // State của searchable taxpayer dropdown
    const [taxpayerSearch, setTaxpayerSearch] = useState("");
    const [isTaxpayerDropdownOpen, setIsTaxpayerDropdownOpen] =
        useState(false);

    // Lấy người nộp thuế
    const getTaxpayer = (taxpayerId: number) => {
        return taxpayers.find((item) => item.id === taxpayerId);
    };

    // Lấy tên người nộp thuế
    const getTaxpayerName = (taxpayerId: number) => {
        const taxpayer = getTaxpayer(taxpayerId);

        return taxpayer
            ? `${taxpayer.full_name} (${taxpayer.tax_code})`
            : "Unknown";
    };

    // Định dạng tiền Việt Nam
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
            maximumFractionDigits: 0,
        }).format(amount);
    };

    // Lọc người nộp thuế trong dropdown
    const filteredTaxpayers = useMemo(() => {
        const keyword = taxpayerSearch.toLowerCase().trim();

        return taxpayers.filter((taxpayer) => {
            return (
                taxpayer.full_name.toLowerCase().includes(keyword) ||
                taxpayer.tax_code.toLowerCase().includes(keyword)
            );
        });
    }, [taxpayers, taxpayerSearch]);

    // Lọc khoản giảm trừ
    const filteredDeductions = useMemo(() => {
        const keyword = searchTerm.toLowerCase().trim();

        return deductions.filter((deduction) => {
            const taxpayerName = getTaxpayerName(
                deduction.taxpayer_id
            );

            const matchesSearch =
                taxpayerName.toLowerCase().includes(keyword) ||
                deduction.deduction_type
                    .toLowerCase()
                    .includes(keyword) ||
                deduction.description.toLowerCase().includes(keyword);

            const matchesType =
                typeFilter === "All" ||
                deduction.deduction_type === typeFilter;

            return matchesSearch && matchesType;
        });
    }, [deductions, searchTerm, typeFilter, taxpayers]);

    // Tổng các khoản giảm trừ đang hiển thị
    const totalDeduction = useMemo(() => {
        return filteredDeductions.reduce(
            (total, item) => total + item.amount,
            0
        );
    }, [filteredDeductions]);

    // Xử lý thay đổi form
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Chọn người nộp thuế
    const handleSelectTaxpayer = (taxpayer: Taxpayer) => {
        setFormData((prev) => ({
            ...prev,
            taxpayer_id: String(taxpayer.id),
        }));

        setTaxpayerSearch(
            `${taxpayer.full_name} (${taxpayer.tax_code})`
        );

        setIsTaxpayerDropdownOpen(false);
    };

    // Mở form thêm mới
    const handleOpenAddForm = () => {
        setEditingId(null);
        setFormData(INITIAL_FORM_DATA);
        setTaxpayerSearch("");
        setIsTaxpayerDropdownOpen(false);
        setIsFormOpen(true);
    };

    // Mở form chỉnh sửa
    const handleEditDeduction = (deduction: Deduction) => {
        setEditingId(deduction.id);

        setFormData({
            taxpayer_id: String(deduction.taxpayer_id),
            deduction_type: deduction.deduction_type,
            amount: String(deduction.amount),
            deduction_date: deduction.deduction_date,
            description: deduction.description,
        });

        const taxpayer = getTaxpayer(deduction.taxpayer_id);

        setTaxpayerSearch(
            taxpayer
                ? `${taxpayer.full_name} (${taxpayer.tax_code})`
                : ""
        );

        setIsTaxpayerDropdownOpen(false);
        setIsFormOpen(true);
    };

    // Thêm mới hoặc cập nhật khoản giảm trừ
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formData.taxpayer_id) return;

        const newDeductionData = {
            taxpayer_id: Number(formData.taxpayer_id),
            deduction_type: formData.deduction_type,
            amount: Number(formData.amount),
            deduction_date: formData.deduction_date,
            description: formData.description.trim(),
        };

        if (editingId !== null) {
            setDeductions((prev) =>
                prev.map((deduction) =>
                    deduction.id === editingId
                        ? {
                              ...deduction,
                              ...newDeductionData,
                          }
                        : deduction
                )
            );
        } else {
            const newDeduction: Deduction = {
                id:
                    deductions.length > 0
                        ? Math.max(
                              ...deductions.map((item) => item.id)
                          ) + 1
                        : 1,
                ...newDeductionData,
            };

            setDeductions((prev) => [...prev, newDeduction]);
        }

        handleCancel();
    };

    // Xóa khoản giảm trừ
    const handleDeleteDeduction = (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this deduction?"
        );

        if (!confirmed) return;

        setDeductions((prev) =>
            prev.filter((deduction) => deduction.id !== id)
        );
    };

    // Đóng form
    const handleCancel = () => {
        setIsFormOpen(false);
        setEditingId(null);
        setFormData(INITIAL_FORM_DATA);
        setTaxpayerSearch("");
        setIsTaxpayerDropdownOpen(false);
    };

    return (
        <div className="space-y-6">
            {/* Page heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Deductions
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage taxpayer deductions and allowances.
                    </p>
                </div>

                <button
                    onClick={handleOpenAddForm}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Deduction
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Total Deductions
                            </p>

                            <p className="mt-2 text-2xl font-bold text-slate-800">
                                {deductions.length}
                            </p>
                        </div>

                        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                            <Wallet size={24} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Total Deduction Amount
                            </p>

                            <p className="mt-2 text-xl font-bold text-green-600">
                                {formatCurrency(totalDeduction)}
                            </p>
                        </div>

                        <div className="rounded-lg bg-green-50 p-3 text-green-600">
                            <Wallet size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Deductions table */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                {/* Search and filter */}
                <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row">
                    <div className="relative max-w-md flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            placeholder="Search deductions..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <select
                        value={typeFilter}
                        onChange={(e) =>
                            setTypeFilter(e.target.value)
                        }
                        className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                        <option value="All">All Types</option>

                        {DEDUCTION_TYPES.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">
                                    Taxpayer
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Deduction Type
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Amount
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Date
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Description
                                </th>

                                <th className="px-6 py-4 text-right font-semibold">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {filteredDeductions.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-6 py-12 text-center text-slate-500"
                                    >
                                        No deductions found.
                                    </td>
                                </tr>
                            )}

                            {filteredDeductions.map((deduction) => (
                                <tr
                                    key={deduction.id}
                                    className="transition hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {getTaxpayerName(
                                            deduction.taxpayer_id
                                        )}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                            {deduction.deduction_type}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {formatCurrency(deduction.amount)}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {deduction.deduction_date}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {deduction.description || "-"}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() =>
                                                    handleEditDeduction(
                                                        deduction
                                                    )
                                                }
                                                title="Edit"
                                                className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDeleteDeduction(
                                                        deduction.id
                                                    )
                                                }
                                                title="Delete"
                                                className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
                    Showing {filteredDeductions.length} of{" "}
                    {deductions.length} deductions
                </div>
            </div>

            {/* Add / Edit modal */}
            {isFormOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <div className="flex items-center gap-2">
                                <Wallet
                                    size={20}
                                    className="text-blue-600"
                                />

                                <h2 className="text-lg font-semibold text-slate-800">
                                    {editingId !== null
                                        ? "Edit Deduction"
                                        : "Add Deduction"}
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={handleCancel}
                                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4 p-6"
                        >
                            {/* Searchable Taxpayer Dropdown */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Taxpayer
                                </label>

                                <div className="relative">
                                    <div className="relative">
                                        <Search
                                            size={18}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            type="text"
                                            value={taxpayerSearch}
                                            onChange={(e) => {
                                                setTaxpayerSearch(
                                                    e.target.value
                                                );

                                                setFormData((prev) => ({
                                                    ...prev,
                                                    taxpayer_id: "",
                                                }));

                                                setIsTaxpayerDropdownOpen(
                                                    true
                                                );
                                            }}
                                            onFocus={() =>
                                                setIsTaxpayerDropdownOpen(
                                                    true
                                                )
                                            }
                                            placeholder="Search by name or tax code..."
                                            required={
                                                !formData.taxpayer_id
                                            }
                                            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-10 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setIsTaxpayerDropdownOpen(
                                                    (prev) => !prev
                                                )
                                            }
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                                        >
                                            <ChevronDown size={18} />
                                        </button>
                                    </div>

                                    {isTaxpayerDropdownOpen && (
                                        <div className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
                                            {filteredTaxpayers.length > 0 ? (
                                                filteredTaxpayers.map(
                                                    (taxpayer) => (
                                                        <button
                                                            key={taxpayer.id}
                                                            type="button"
                                                            onClick={() =>
                                                                handleSelectTaxpayer(
                                                                    taxpayer
                                                                )
                                                            }
                                                            className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-blue-50"
                                                        >
                                                            <div>
                                                                <p className="text-sm font-medium text-slate-800">
                                                                    {
                                                                        taxpayer.full_name
                                                                    }
                                                                </p>

                                                                <p className="mt-1 text-xs text-slate-500">
                                                                    {
                                                                        taxpayer.tax_code
                                                                    }
                                                                </p>
                                                            </div>

                                                            {formData.taxpayer_id ===
                                                                String(
                                                                    taxpayer.id
                                                                ) && (
                                                                <Check
                                                                    size={18}
                                                                    className="text-blue-600"
                                                                />
                                                            )}
                                                        </button>
                                                    )
                                                )
                                            ) : (
                                                <p className="px-4 py-3 text-sm text-slate-500">
                                                    No taxpayers found.
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {formData.taxpayer_id && (
                                    <p className="mt-1.5 text-xs text-green-600">
                                        Selected:{" "}
                                        {getTaxpayerName(
                                            Number(formData.taxpayer_id)
                                        )}
                                    </p>
                                )}
                            </div>

                            {/* Deduction Type */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Deduction Type
                                </label>

                                <select
                                    name="deduction_type"
                                    value={formData.deduction_type}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                >
                                    <option value="">
                                        Select deduction type
                                    </option>

                                    {DEDUCTION_TYPES.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Amount */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Amount (VND)
                                </label>

                                <input
                                    type="number"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleInputChange}
                                    placeholder="Enter amount"
                                    min="0"
                                    step="1"
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Date */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Deduction Date
                                </label>

                                <input
                                    type="date"
                                    name="deduction_date"
                                    value={formData.deduction_date}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Enter description"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Form buttons */}
                            <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={!formData.taxpayer_id}
                                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {editingId !== null
                                        ? "Save Changes"
                                        : "Add Deduction"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Deductions;
