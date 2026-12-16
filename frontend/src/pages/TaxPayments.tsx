import { useMemo, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    CreditCard,
    CheckCircle,
    Clock,
    ChevronDown,
} from "lucide-react";

// Types

interface Taxpayer {
    id: number;
    full_name: string;
    tax_code: string;
}

interface TaxDeclaration {
    id: number;
    taxpayer_id: number;
    tax_period: string;
    tax_amount: number;
}

interface TaxPayment {
    id: number;
    declaration_id: number;
    payment_date: string;
    amount: number;
    payment_method: string;
    status: "Completed" | "Pending" | "Failed";
    transaction_reference: string;
}

interface TaxPaymentFormData {
    declaration_id: string;
    payment_date: string;
    amount: string;
    payment_method: string;
    status: "Completed" | "Pending" | "Failed";
    transaction_reference: string;
}

// Mock data

const INITIAL_TAXPAYERS: Taxpayer[] = [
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

const INITIAL_DECLARATIONS: TaxDeclaration[] = [
    {
        id: 1,
        taxpayer_id: 1,
        tax_period: "2026",
        tax_amount: 15000000,
    },
    {
        id: 2,
        taxpayer_id: 2,
        tax_period: "2026",
        tax_amount: 12000000,
    },
    {
        id: 3,
        taxpayer_id: 3,
        tax_period: "2026",
        tax_amount: 8500000,
    },
];

const INITIAL_PAYMENTS: TaxPayment[] = [
    {
        id: 1,
        declaration_id: 1,
        payment_date: "2026-02-15",
        amount: 15000000,
        payment_method: "Bank Transfer",
        status: "Completed",
        transaction_reference: "TXN2026001",
    },
    {
        id: 2,
        declaration_id: 2,
        payment_date: "2026-02-20",
        amount: 6000000,
        payment_method: "E-wallet",
        status: "Pending",
        transaction_reference: "TXN2026002",
    },
    {
        id: 3,
        declaration_id: 3,
        payment_date: "2026-03-01",
        amount: 8500000,
        payment_method: "Bank Transfer",
        status: "Completed",
        transaction_reference: "TXN2026003",
    },
];

const INITIAL_FORM_DATA: TaxPaymentFormData = {
    declaration_id: "",
    payment_date: "",
    amount: "",
    payment_method: "Bank Transfer",
    status: "Pending",
    transaction_reference: "",
};

const PAYMENT_METHODS = [
    "Bank Transfer",
    "Cash",
    "E-wallet",
];

const PAYMENT_STATUSES = [
    "Completed",
    "Pending",
    "Failed",
] as const;

// Helper functions

function formatCurrency(amount: number) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
        maximumFractionDigits: 0,
    }).format(amount);
}

function formatDate(date: string) {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("vi-VN");
}

function getStatusStyle(status: TaxPayment["status"]) {
    switch (status) {
        case "Completed":
            return "bg-green-100 text-green-700";

        case "Pending":
            return "bg-yellow-100 text-yellow-700";

        case "Failed":
            return "bg-red-100 text-red-700";

        default:
            return "bg-slate-100 text-slate-700";
    }
}

// Component

function TaxPayments() {
    const [taxpayers] = useState<Taxpayer[]>(INITIAL_TAXPAYERS);
    const [declarations] = useState<TaxDeclaration[]>(
        INITIAL_DECLARATIONS
    );

    const [payments, setPayments] = useState<TaxPayment[]>(
        INITIAL_PAYMENTS
    );

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPaymentId, setEditingPaymentId] = useState<number | null>(
        null
    );

    const [formData, setFormData] = useState<TaxPaymentFormData>(
        INITIAL_FORM_DATA
    );

    // Searchable declaration dropdown

    const [declarationSearch, setDeclarationSearch] = useState("");
    const [isDeclarationDropdownOpen, setIsDeclarationDropdownOpen] =
        useState(false);

    const filteredDeclarations = declarations.filter((declaration) => {
        const taxpayer = taxpayers.find(
            (item) => item.id === declaration.taxpayer_id
        );

        const search = declarationSearch.toLowerCase();

        return (
            taxpayer?.full_name.toLowerCase().includes(search) ||
            taxpayer?.tax_code.toLowerCase().includes(search) ||
            declaration.tax_period.toLowerCase().includes(search)
        );
    });

    function getTaxpayerName(declarationId: number) {
        const declaration = declarations.find(
            (item) => item.id === declarationId
        );

        const taxpayer = taxpayers.find(
            (item) => item.id === declaration?.taxpayer_id
        );

        return taxpayer?.full_name ?? "Unknown taxpayer";
    }

    function getTaxpayerCode(declarationId: number) {
        const declaration = declarations.find(
            (item) => item.id === declarationId
        );

        const taxpayer = taxpayers.find(
            (item) => item.id === declaration?.taxpayer_id
        );

        return taxpayer?.tax_code ?? "-";
    }

    function getTaxPeriod(declarationId: number) {
        const declaration = declarations.find(
            (item) => item.id === declarationId
        );

        return declaration?.tax_period ?? "-";
    }

    function handleSelectDeclaration(declaration: TaxDeclaration) {
        setFormData((previous) => ({
            ...previous,
            declaration_id: String(declaration.id),
            amount: String(declaration.tax_amount),
        }));

        const taxpayer = taxpayers.find(
            (item) => item.id === declaration.taxpayer_id
        );

        setDeclarationSearch(
            `${taxpayer?.full_name ?? ""} - ${declaration.tax_period}`
        );

        setIsDeclarationDropdownOpen(false);
    }

    // Filter payments

    const filteredPayments = useMemo(() => {
        return payments.filter((payment) => {
            const taxpayerName = getTaxpayerName(
                payment.declaration_id
            ).toLowerCase();

            const taxpayerCode = getTaxpayerCode(
                payment.declaration_id
            ).toLowerCase();

            const transactionReference =
                payment.transaction_reference.toLowerCase();

            const search = searchTerm.toLowerCase();

            const matchesSearch =
                taxpayerName.includes(search) ||
                taxpayerCode.includes(search) ||
                transactionReference.includes(search);

            const matchesStatus =
                statusFilter === "All" ||
                payment.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [payments, searchTerm, statusFilter, declarations, taxpayers]);

    // Statistics

    const totalPayments = payments.length;

    const completedPayments = payments.filter(
        (payment) => payment.status === "Completed"
    );

    const pendingPayments = payments.filter(
        (payment) => payment.status === "Pending"
    );

    const totalPaid = completedPayments.reduce(
        (total, payment) => total + payment.amount,
        0
    );

    // Modal handlers

    function openAddModal() {
        setEditingPaymentId(null);
        setFormData(INITIAL_FORM_DATA);
        setDeclarationSearch("");
        setIsDeclarationDropdownOpen(false);
        setIsModalOpen(true);
    }

    function openEditModal(payment: TaxPayment) {
        setEditingPaymentId(payment.id);

        setFormData({
            declaration_id: String(payment.declaration_id),
            payment_date: payment.payment_date,
            amount: String(payment.amount),
            payment_method: payment.payment_method,
            status: payment.status,
            transaction_reference: payment.transaction_reference,
        });

        const declaration = declarations.find(
            (item) => item.id === payment.declaration_id
        );

        const taxpayer = taxpayers.find(
            (item) => item.id === declaration?.taxpayer_id
        );

        setDeclarationSearch(
            `${taxpayer?.full_name ?? ""} - ${declaration?.tax_period ?? ""}`
        );

        setIsDeclarationDropdownOpen(false);
        setIsModalOpen(true);
    }

    function closeModal() {
        setIsModalOpen(false);
        setEditingPaymentId(null);
        setFormData(INITIAL_FORM_DATA);
        setDeclarationSearch("");
        setIsDeclarationDropdownOpen(false);
    }

    // Form handlers

    function handleInputChange(
        event: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement
        >
    ) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!formData.declaration_id) {
            alert("Please select a tax declaration.");
            return;
        }

        const amount = Number(formData.amount);

        if (!Number.isFinite(amount) || amount <= 0) {
            alert("Payment amount must be greater than zero.");
            return;
        }

        const paymentData: TaxPayment = {
            id: editingPaymentId ?? Date.now(),
            declaration_id: Number(formData.declaration_id),
            payment_date: formData.payment_date,
            amount,
            payment_method: formData.payment_method,
            status: formData.status,
            transaction_reference: formData.transaction_reference.trim(),
        };

        if (editingPaymentId !== null) {
            setPayments((previous) =>
                previous.map((payment) =>
                    payment.id === editingPaymentId
                        ? paymentData
                        : payment
                )
            );
        } else {
            setPayments((previous) => [
                ...previous,
                paymentData,
            ]);
        }

        closeModal();
    }

    function handleDelete(paymentId: number) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this payment?"
        );

        if (!confirmed) return;

        setPayments((previous) =>
            previous.filter((payment) => payment.id !== paymentId)
        );
    }

    // Render

    return (
        <div className="space-y-6">
            {/* Page heading */}

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Tax Payments
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage and track tax payments.
                    </p>
                </div>

                <button
                    onClick={openAddModal}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Payment
                </button>
            </div>

            {/* Statistics */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Total Payments
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-slate-800">
                                {totalPayments}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                            <CreditCard size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Total Paid
                            </p>

                            <h2 className="mt-2 text-xl font-bold text-slate-800">
                                {formatCurrency(totalPaid)}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-green-100 p-3 text-green-600">
                            <CheckCircle size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Pending Payments
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-slate-800">
                                {pendingPayments.length}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-yellow-100 p-3 text-yellow-600">
                            <Clock size={22} />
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
                            placeholder="Search taxpayer or transaction reference..."
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }
                        className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="Failed">Failed</option>
                    </select>
                </div>
            </div>

            {/* Payments table */}

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1000px] text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">
                                    Taxpayer
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Tax Period
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Payment Date
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Amount
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Payment Method
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Transaction Reference
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Status
                                </th>

                                <th className="px-6 py-4 text-right font-semibold">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {filteredPayments.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="px-6 py-10 text-center text-slate-500"
                                    >
                                        No payments found.
                                    </td>
                                </tr>
                            )}

                            {filteredPayments.map((payment) => (
                                <tr
                                    key={payment.id}
                                    className="transition hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-800">
                                            {getTaxpayerName(
                                                payment.declaration_id
                                            )}
                                        </div>

                                        <div className="mt-1 text-xs text-slate-500">
                                            {getTaxpayerCode(
                                                payment.declaration_id
                                            )}
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {getTaxPeriod(
                                            payment.declaration_id
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {formatDate(payment.payment_date)}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {formatCurrency(payment.amount)}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {payment.payment_method}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {payment.transaction_reference || "-"}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                                                payment.status
                                            )}`}
                                        >
                                            {payment.status}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() =>
                                                    openEditModal(payment)
                                                }
                                                title="Edit payment"
                                                className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(payment.id)
                                                }
                                                title="Delete payment"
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
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <div>
                                <h2 className="text-lg font-semibold text-slate-800">
                                    {editingPaymentId !== null
                                        ? "Edit Payment"
                                        : "Add Payment"}
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Enter payment information below.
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
                            {/* Declaration searchable dropdown */}

                            <div className="relative">
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Tax Declaration
                                </label>

                                <div className="relative">
                                    <input
                                        type="text"
                                        value={declarationSearch}
                                        placeholder="Search taxpayer name, tax code or period..."
                                        onChange={(event) => {
                                            setDeclarationSearch(
                                                event.target.value
                                            );

                                            setFormData((previous) => ({
                                                ...previous,
                                                declaration_id: "",
                                                amount: "",
                                            }));

                                            setIsDeclarationDropdownOpen(true);
                                        }}
                                        onFocus={() =>
                                            setIsDeclarationDropdownOpen(true)
                                        }
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 pr-10 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        required={!formData.declaration_id}
                                    />

                                    <ChevronDown
                                        size={18}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                                    />
                                </div>

                                {isDeclarationDropdownOpen && (
                                    <div className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">
                                        {filteredDeclarations.length > 0 ? (
                                            filteredDeclarations.map(
                                                (declaration) => {
                                                    const taxpayer =
                                                        taxpayers.find(
                                                            (item) =>
                                                                item.id ===
                                                                declaration.taxpayer_id
                                                        );

                                                    return (
                                                        <button
                                                            key={declaration.id}
                                                            type="button"
                                                            onClick={() =>
                                                                handleSelectDeclaration(
                                                                    declaration
                                                                )
                                                            }
                                                            className="block w-full border-b border-slate-100 px-4 py-3 text-left transition last:border-0 hover:bg-blue-50"
                                                        >
                                                            <div className="text-sm font-medium text-slate-800">
                                                                {taxpayer?.full_name}
                                                            </div>

                                                            <div className="mt-1 text-xs text-slate-500">
                                                                {taxpayer?.tax_code}
                                                                {" · "}
                                                                Period: {declaration.tax_period}
                                                                {" · "}
                                                                Tax: {formatCurrency(
                                                                    declaration.tax_amount
                                                                )}
                                                            </div>
                                                        </button>
                                                    );
                                                }
                                            )
                                        ) : (
                                            <p className="px-4 py-3 text-sm text-slate-500">
                                                No declarations found.
                                            </p>
                                        )}
                                    </div>
                                )}

                                <p className="mt-1 text-xs text-slate-500">
                                    Search and select a tax declaration.
                                </p>
                            </div>

                            {/* Payment date and amount */}

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Payment Date
                                    </label>

                                    <input
                                        type="date"
                                        name="payment_date"
                                        value={formData.payment_date}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Payment Amount (VND)
                                    </label>

                                    <input
                                        type="number"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleInputChange}
                                        min="1"
                                        step="1"
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            {/* Payment method and status */}

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Payment Method
                                    </label>

                                    <select
                                        name="payment_method"
                                        value={formData.payment_method}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    >
                                        {PAYMENT_METHODS.map((method) => (
                                            <option
                                                key={method}
                                                value={method}
                                            >
                                                {method}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                    >
                                        {PAYMENT_STATUSES.map((status) => (
                                            <option
                                                key={status}
                                                value={status}
                                            >
                                                {status}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Transaction reference */}

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Transaction Reference
                                </label>

                                <input
                                    type="text"
                                    name="transaction_reference"
                                    value={formData.transaction_reference}
                                    onChange={handleInputChange}
                                    placeholder="Enter transaction reference"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Form actions */}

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
                                    {editingPaymentId !== null
                                        ? "Save Changes"
                                        : "Add Payment"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TaxPayments;

