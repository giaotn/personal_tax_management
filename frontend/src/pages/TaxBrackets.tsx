
import { useMemo, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Percent,
    Layers,
    Calculator,
} from "lucide-react";

// Types

interface TaxBracket {
    id: number;
    tax_year: number;
    bracket_level: number;
    lower_bound: number;
    upper_bound: number | null;
    tax_rate: number;
    cumulative_deduction: number;
}

interface TaxBracketFormData {
    tax_year: string;
    bracket_level: string;
    lower_bound: string;
    upper_bound: string;
    tax_rate: string;
    cumulative_deduction: string;
}

// Constants

const INITIAL_FORM_DATA: TaxBracketFormData = {
    tax_year: "2026",
    bracket_level: "",
    lower_bound: "",
    upper_bound: "",
    tax_rate: "",
    cumulative_deduction: "",
};

// Illustrative mock data only.
// Replace with the legally applicable tax brackets when connecting the API.

const INITIAL_TAX_BRACKETS: TaxBracket[] = [
    {
        id: 1,
        tax_year: 2026,
        bracket_level: 1,
        lower_bound: 0,
        upper_bound: 10000000,
        tax_rate: 5,
        cumulative_deduction: 0,
    },
    {
        id: 2,
        tax_year: 2026,
        bracket_level: 2,
        lower_bound: 10000000,
        upper_bound: 30000000,
        tax_rate: 10,
        cumulative_deduction: 500000,
    },
    {
        id: 3,
        tax_year: 2026,
        bracket_level: 3,
        lower_bound: 30000000,
        upper_bound: 60000000,
        tax_rate: 15,
        cumulative_deduction: 2000000,
    },
    {
        id: 4,
        tax_year: 2026,
        bracket_level: 4,
        lower_bound: 60000000,
        upper_bound: 100000000,
        tax_rate: 20,
        cumulative_deduction: 5000000,
    },
    {
        id: 5,
        tax_year: 2026,
        bracket_level: 5,
        lower_bound: 100000000,
        upper_bound: null,
        tax_rate: 25,
        cumulative_deduction: 10000000,
    },
];

// Helper functions

function formatCurrency(amount: number) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
        maximumFractionDigits: 0,
    }).format(amount);
}

function formatIncomeRange(bracket: TaxBracket) {
    if (bracket.upper_bound === null) {
        return `From ${formatCurrency(bracket.lower_bound)}`;
    }

    return `${formatCurrency(bracket.lower_bound)} - ${formatCurrency(
        bracket.upper_bound
    )}`;
}

// Component

function TaxBrackets() {
    const [taxBrackets, setTaxBrackets] = useState<TaxBracket[]>(
        INITIAL_TAX_BRACKETS
    );

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedYear, setSelectedYear] = useState("All");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBracketId, setEditingBracketId] = useState<number | null>(
        null
    );

    const [formData, setFormData] = useState<TaxBracketFormData>(
        INITIAL_FORM_DATA
    );

    // Filter

    const availableYears = Array.from(
        new Set(taxBrackets.map((bracket) => bracket.tax_year))
    ).sort((a, b) => b - a);

    const filteredBrackets = useMemo(() => {
        return taxBrackets.filter((bracket) => {
            const matchesSearch =
                String(bracket.bracket_level).includes(searchTerm) ||
                String(bracket.tax_rate).includes(searchTerm) ||
                String(bracket.tax_year).includes(searchTerm);

            const matchesYear =
                selectedYear === "All" ||
                bracket.tax_year === Number(selectedYear);

            return matchesSearch && matchesYear;
        });
    }, [taxBrackets, searchTerm, selectedYear]);

    // Statistics

    const totalBrackets = taxBrackets.length;

    const totalYears = availableYears.length;

    const highestTaxRate =
        taxBrackets.length > 0
            ? Math.max(...taxBrackets.map((bracket) => bracket.tax_rate))
            : 0;

    // Modal handlers

    function openAddModal() {
        setEditingBracketId(null);
        setFormData(INITIAL_FORM_DATA);
        setIsModalOpen(true);
    }

    function openEditModal(bracket: TaxBracket) {
        setEditingBracketId(bracket.id);

        setFormData({
            tax_year: String(bracket.tax_year),
            bracket_level: String(bracket.bracket_level),
            lower_bound: String(bracket.lower_bound),
            upper_bound:
                bracket.upper_bound === null
                    ? ""
                    : String(bracket.upper_bound),
            tax_rate: String(bracket.tax_rate),
            cumulative_deduction: String(
                bracket.cumulative_deduction
            ),
        });

        setIsModalOpen(true);
    }

    function closeModal() {
        setIsModalOpen(false);
        setEditingBracketId(null);
        setFormData(INITIAL_FORM_DATA);
    }

    // Form handlers

    function handleInputChange(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const taxYear = Number(formData.tax_year);
        const bracketLevel = Number(formData.bracket_level);
        const lowerBound = Number(formData.lower_bound);
        const upperBound =
            formData.upper_bound.trim() === ""
                ? null
                : Number(formData.upper_bound);
        const taxRate = Number(formData.tax_rate);
        const cumulativeDeduction = Number(
            formData.cumulative_deduction
        );

        if (
            !Number.isInteger(taxYear) ||
            taxYear < 2000 ||
            taxYear > 2100
        ) {
            alert("Please enter a valid tax year.");
            return;
        }

        if (!Number.isInteger(bracketLevel) || bracketLevel < 1) {
            alert("Bracket level must be a positive integer.");
            return;
        }

        if (
            !Number.isFinite(lowerBound) ||
            lowerBound < 0
        ) {
            alert("Lower bound must be zero or greater.");
            return;
        }

        if (
            upperBound !== null &&
            (!Number.isFinite(upperBound) || upperBound <= lowerBound)
        ) {
            alert("Upper bound must be greater than lower bound.");
            return;
        }

        if (
            !Number.isFinite(taxRate) ||
            taxRate <= 0 ||
            taxRate > 100
        ) {
            alert("Tax rate must be between 0 and 100.");
            return;
        }

        if (
            !Number.isFinite(cumulativeDeduction) ||
            cumulativeDeduction < 0
        ) {
            alert("Cumulative deduction must be zero or greater.");
            return;
        }

        const duplicateBracket = taxBrackets.some(
            (bracket) =>
                bracket.tax_year === taxYear &&
                bracket.bracket_level === bracketLevel &&
                bracket.id !== editingBracketId
        );

        if (duplicateBracket) {
            alert("This bracket level already exists for that tax year.");
            return;
        }

        const bracketData: TaxBracket = {
            id: editingBracketId ?? Date.now(),
            tax_year: taxYear,
            bracket_level: bracketLevel,
            lower_bound: lowerBound,
            upper_bound: upperBound,
            tax_rate: taxRate,
            cumulative_deduction: cumulativeDeduction,
        };

        if (editingBracketId !== null) {
            setTaxBrackets((previous) =>
                previous.map((bracket) =>
                    bracket.id === editingBracketId
                        ? bracketData
                        : bracket
                )
            );
        } else {
            setTaxBrackets((previous) => [
                ...previous,
                bracketData,
            ]);
        }

        closeModal();
    }

    function handleDelete(bracketId: number) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this tax bracket?"
        );

        if (!confirmed) return;

        setTaxBrackets((previous) =>
            previous.filter((bracket) => bracket.id !== bracketId)
        );
    }

    // Render

    return (
        <div className="space-y-6">
            {/* Page heading */}

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Tax Brackets
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage progressive personal income tax brackets.
                    </p>
                </div>

                <button
                    onClick={openAddModal}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Tax Bracket
                </button>
            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Total Brackets
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-slate-800">
                                {totalBrackets}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                            <Layers size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Tax Years
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-slate-800">
                                {totalYears}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                            <Calculator size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Highest Tax Rate
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-slate-800">
                                {highestTaxRate}%
                            </h2>
                        </div>

                        <div className="rounded-lg bg-orange-100 p-3 text-orange-600">
                            <Percent size={22} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and filter */}

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            placeholder="Search by bracket, tax rate or year..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <select
                        value={selectedYear}
                        onChange={(event) =>
                            setSelectedYear(event.target.value)
                        }
                        className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="All">All Tax Years</option>

                        {availableYears.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Tax brackets table */}

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">
                                    Tax Year
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Bracket
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Income Range
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Tax Rate
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Cumulative Deduction
                                </th>

                                <th className="px-6 py-4 text-right font-semibold">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {filteredBrackets.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-6 py-10 text-center text-slate-500"
                                    >
                                        No tax brackets found.
                                    </td>
                                </tr>
                            )}

                            {filteredBrackets.map((bracket) => (
                                <tr
                                    key={bracket.id}
                                    className="transition hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4 text-slate-600">
                                        {bracket.tax_year}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                            Level {bracket.bracket_level}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {formatIncomeRange(bracket)}
                                    </td>

                                    <td className="px-6 py-4 font-semibold text-slate-800">
                                        {bracket.tax_rate}%
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {formatCurrency(
                                            bracket.cumulative_deduction
                                        )}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() =>
                                                    openEditModal(bracket)
                                                }
                                                title="Edit bracket"
                                                className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(bracket.id)
                                                }
                                                title="Delete bracket"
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
            </div>

            {/* Add/Edit modal */}

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <div>
                                <h2 className="text-lg font-semibold text-slate-800">
                                    {editingBracketId !== null
                                        ? "Edit Tax Bracket"
                                        : "Add Tax Bracket"}
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Enter tax bracket information below.
                                </p>
                            </div>

                            <button
                                onClick={closeModal}
                                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 p-6"
                        >
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Tax Year
                                    </label>

                                    <input
                                        type="number"
                                        name="tax_year"
                                        value={formData.tax_year}
                                        onChange={handleInputChange}
                                        min="2000"
                                        max="2100"
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Bracket Level
                                    </label>

                                    <input
                                        type="number"
                                        name="bracket_level"
                                        value={formData.bracket_level}
                                        onChange={handleInputChange}
                                        min="1"
                                        step="1"
                                        required
                                        placeholder="e.g. 1"
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Lower Bound (VND)
                                    </label>

                                    <input
                                        type="number"
                                        name="lower_bound"
                                        value={formData.lower_bound}
                                        onChange={handleInputChange}
                                        min="0"
                                        required
                                        placeholder="e.g. 10000000"
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Upper Bound (VND)
                                    </label>

                                    <input
                                        type="number"
                                        name="upper_bound"
                                        value={formData.upper_bound}
                                        onChange={handleInputChange}
                                        min="0"
                                        placeholder="Leave empty for unlimited"
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Tax Rate (%)
                                    </label>

                                    <input
                                        type="number"
                                        name="tax_rate"
                                        value={formData.tax_rate}
                                        onChange={handleInputChange}
                                        min="0.01"
                                        max="100"
                                        step="0.01"
                                        required
                                        placeholder="e.g. 5"
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Cumulative Deduction (VND)
                                    </label>

                                    <input
                                        type="number"
                                        name="cumulative_deduction"
                                        value={formData.cumulative_deduction}
                                        onChange={handleInputChange}
                                        min="0"
                                        required
                                        placeholder="e.g. 500000"
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                                <p className="font-medium">
                                    Progressive tax formula
                                </p>

                                <p className="mt-2">
                                    Tax = Taxable Income × Tax Rate -
                                    Cumulative Deduction
                                </p>

                                <p className="mt-2 text-xs text-blue-700">
                                    The tax rate is entered as a percentage.
                                    For example, enter 5 for 5%.
                                </p>
                            </div>

                            <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                                >
                                    {editingBracketId !== null
                                        ? "Save Changes"
                                        : "Add Tax Bracket"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TaxBrackets;
