import { useState } from "react";

// Taxpayer structure
interface Taxpayer {
    id: number;
    full_name: string;
    tax_code: string;
}

// Income structure
interface Income {
    id: number;
    taxpayer_id: number;
    income_type: string;
    amount: number;
    income_date: string;
}

// Income form structure
interface IncomeFormData {
    taxpayer_id: string;
    income_type: string;
    amount: string;
    income_date: string;
}

const INITIAL_FORM_DATA: IncomeFormData = {
    taxpayer_id: "",
    income_type: "",
    amount: "",
    income_date: "",
};

function Income() {
    // Mock taxpayers
    const taxpayers: Taxpayer[] = [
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
    ];

    // Mock income data
    const [incomes, setIncomes] = useState<Income[]>([
        {
            id: 1,
            taxpayer_id: 1,
            income_type: "Salary",
            amount: 25000000,
            income_date: "2026-01-15",
        },
        {
            id: 2,
            taxpayer_id: 2,
            income_type: "Business",
            amount: 35000000,
            income_date: "2026-01-20",
        },
        {
            id: 3,
            taxpayer_id: 3,
            income_type: "Salary",
            amount: 20000000,
            income_date: "2026-02-01",
        },
    ]);

    // Search state
    const [searchTerm, setSearchTerm] = useState("");

    // Form visibility
    const [showForm, setShowForm] = useState(false);

    // Editing income ID
    const [editingId, setEditingId] = useState<number | null>(null);

    // Form data
    const [formData, setFormData] =
        useState<IncomeFormData>(INITIAL_FORM_DATA);

    // Find taxpayer by ID
    const getTaxpayerName = (taxpayerId: number) => {
        return (
            taxpayers.find((taxpayer) => taxpayer.id === taxpayerId)
                ?.full_name ?? "Unknown"
        );
    };

    // Filter incomes
    const filteredIncomes = incomes.filter((income) => {
        const search = searchTerm.toLowerCase().trim();

        const taxpayerName = getTaxpayerName(
            income.taxpayer_id
        ).toLowerCase();

        return (
            income.income_type.toLowerCase().includes(search) ||
            taxpayerName.includes(search)
        );
    });

    // Handle input changes
    const handleInputChange = (
        field: keyof IncomeFormData,
        value: string
    ) => {
        setFormData((previousData) => ({
            ...previousData,
            [field]: value,
        }));
    };

    // Open Add form
    const handleOpenAddForm = () => {
        setEditingId(null);
        setFormData({ ...INITIAL_FORM_DATA });
        setShowForm(true);
    };

    // Open Edit form
    const handleEditIncome = (income: Income) => {
        setEditingId(income.id);

        setFormData({
            taxpayer_id: String(income.taxpayer_id),
            income_type: income.income_type,
            amount: String(income.amount),
            income_date: income.income_date,
        });

        setShowForm(true);
    };

    // Add or Update income
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const incomeData = {
            taxpayer_id: Number(formData.taxpayer_id),
            income_type: formData.income_type,
            amount: Number(formData.amount),
            income_date: formData.income_date,
        };

        if (editingId !== null) {
            // Update existing income
            setIncomes((previousIncomes) =>
                previousIncomes.map((income) =>
                    income.id === editingId
                        ? {
                              ...income,
                              ...incomeData,
                          }
                        : income
                )
            );
        } else {
            // Generate new ID
            const newId =
                incomes.length > 0
                    ? Math.max(
                          ...incomes.map((income) => income.id)
                      ) + 1
                    : 1;

            // Create new income
            const newIncome: Income = {
                id: newId,
                ...incomeData,
            };

            setIncomes((previousIncomes) => [
                ...previousIncomes,
                newIncome,
            ]);
        }

        // Reset form
        setFormData({ ...INITIAL_FORM_DATA });
        setEditingId(null);
        setShowForm(false);
    };

    // Cancel form
    const handleCancel = () => {
        setFormData({ ...INITIAL_FORM_DATA });
        setEditingId(null);
        setShowForm(false);
    };

    // Delete income
    const handleDeleteIncome = (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this income?"
        );

        if (!confirmed) {
            return;
        }

        setIncomes((previousIncomes) =>
            previousIncomes.filter((income) => income.id !== id)
        );
    };

    // Format amount as VND
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
            maximumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div className="space-y-6">

            {/* Page heading */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Income
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage taxpayer income records.
                    </p>
                </div>

                <button
                    onClick={handleOpenAddForm}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    + Add Income
                </button>
            </div>

            {/* Add / Edit Form */}
            {showForm && (
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-6 text-lg font-semibold text-slate-800">
                        {editingId !== null
                            ? "Edit Income"
                            : "Add New Income"}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            {/* Taxpayer */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Taxpayer *
                                </label>

                                <select
                                    required
                                    value={formData.taxpayer_id}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "taxpayer_id",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-blue-500"
                                >
                                    <option value="">
                                        Select taxpayer
                                    </option>

                                    {taxpayers.map((taxpayer) => (
                                        <option
                                            key={taxpayer.id}
                                            value={taxpayer.id}
                                        >
                                            {taxpayer.full_name} ({taxpayer.tax_code})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Income Type */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Income Type *
                                </label>

                                <select
                                    required
                                    value={formData.income_type}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "income_type",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-blue-500"
                                >
                                    <option value="">
                                        Select income type
                                    </option>

                                    <option value="Salary">
                                        Salary
                                    </option>

                                    <option value="Business">
                                        Business
                                    </option>

                                    <option value="Investment">
                                        Investment
                                    </option>

                                    <option value="Rental">
                                        Rental
                                    </option>

                                    <option value="Other">
                                        Other
                                    </option>
                                </select>
                            </div>

                            {/* Amount */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Amount (VND) *
                                </label>

                                <input
                                    type="number"
                                    required
                                    min="0.01"
                                    step="0.01"
                                    value={formData.amount}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "amount",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter amount"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Income Date */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Income Date *
                                </label>

                                <input
                                    type="date"
                                    required
                                    value={formData.income_date}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "income_date",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        {/* Form buttons */}
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                            >
                                {editingId !== null ? "Update" : "Save"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Income Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

                {/* Table heading and search */}
                <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-semibold text-slate-800">
                            Income List
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {filteredIncomes.length} income records found
                        </p>
                    </div>

                    <input
                        type="text"
                        placeholder="Search by income type or taxpayer..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-80"
                    />
                </div>

                {/* Table content */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">

                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-medium">
                                    Taxpayer
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    Income Type
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    Amount
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    Income Date
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {/* Empty state */}
                            {filteredIncomes.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-6 py-8 text-center text-slate-500"
                                    >
                                        No income records found.
                                    </td>
                                </tr>
                            )}

                            {/* Income rows */}
                            {filteredIncomes.map((income) => (
                                <tr
                                    key={income.id}
                                    className="hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-800">
                                            {getTaxpayerName(income.taxpayer_id)}
                                        </div>

                                        <div className="mt-1 text-xs text-slate-500">
                                            {taxpayers.find(
                                                (taxpayer) =>
                                                    taxpayer.id === income.taxpayer_id
                                            )?.tax_code ?? "-"}
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {income.income_type}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {formatCurrency(income.amount)}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {income.income_date}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() =>
                                                    handleEditIncome(income)
                                                }
                                                className="font-medium text-blue-600 hover:text-blue-800"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDeleteIncome(income.id)
                                                }
                                                className="font-medium text-red-600 hover:text-red-800"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Income;

