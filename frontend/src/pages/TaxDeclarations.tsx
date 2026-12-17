import { useMemo, useState } from "react";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    X,
    FileText,
} from "lucide-react";

// Thông tin người nộp thuế
interface Taxpayer {
    id: number;
    full_name: string;
    tax_code: string;
}

// Thông tin tờ khai thuế
interface TaxDeclaration {
    id: number;
    taxpayer_id: number;
    tax_period: string;
    total_income: number;
    total_deduction: number;
    taxable_income: number;
    tax_amount: number;
    status: string;
    created_at: string;
}

// Dữ liệu form
interface TaxDeclarationFormData {
    taxpayer_id: string;
    tax_period: string;
    status: string;
}

const INITIAL_FORM_DATA: TaxDeclarationFormData = {
    taxpayer_id: "",
    tax_period: "",
    status: "Draft",
};

function TaxDeclarations() {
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

    // Danh sách tờ khai thuế mẫu
    const [declarations, setDeclarations] = useState<TaxDeclaration[]>([
        {
            id: 1,
            taxpayer_id: 1,
            tax_period: "2026",
            total_income: 300000000,
            total_deduction: 132000000,
            taxable_income: 168000000,
            tax_amount: 16800000,
            status: "Submitted",
            created_at: "2026-01-15",
        },
        {
            id: 2,
            taxpayer_id: 2,
            tax_period: "2026",
            total_income: 420000000,
            total_deduction: 132000000,
            taxable_income: 288000000,
            tax_amount: 28800000,
            status: "Draft",
            created_at: "2026-02-10",
        },
        {
            id: 3,
            taxpayer_id: 3,
            tax_period: "2025",
            total_income: 240000000,
            total_deduction: 132000000,
            taxable_income: 108000000,
            tax_amount: 10800000,
            status: "Approved",
            created_at: "2025-12-20",
        },
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formData, setFormData] =
        useState<TaxDeclarationFormData>(INITIAL_FORM_DATA);

    // Lấy thông tin người nộp thuế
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

    // Lọc danh sách tờ khai
    const filteredDeclarations = useMemo(() => {
        const keyword = searchTerm.toLowerCase().trim();

        return declarations.filter((declaration) => {
            const taxpayerName = getTaxpayerName(
                declaration.taxpayer_id
            );

            return (
                taxpayerName.toLowerCase().includes(keyword) ||
                declaration.tax_period.toLowerCase().includes(keyword) ||
                declaration.status.toLowerCase().includes(keyword)
            );
        });
    }, [declarations, searchTerm, taxpayers]);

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

    // Mở form thêm mới
    const handleOpenAddForm = () => {
        setEditingId(null);
        setFormData(INITIAL_FORM_DATA);
        setIsFormOpen(true);
    };

    // Mở form chỉnh sửa
    const handleEditDeclaration = (
        declaration: TaxDeclaration
    ) => {
        setEditingId(declaration.id);

        setFormData({
            taxpayer_id: String(declaration.taxpayer_id),
            tax_period: declaration.tax_period,
            status: declaration.status,
        });

        setIsFormOpen(true);
    };

    // Thêm mới hoặc cập nhật tờ khai
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const taxpayerId = Number(formData.taxpayer_id);

        if (editingId !== null) {
            // Chỉnh sửa tờ khai
            setDeclarations((prev) =>
                prev.map((declaration) =>
                    declaration.id === editingId
                        ? {
                              ...declaration,
                              taxpayer_id: taxpayerId,
                              tax_period: formData.tax_period,
                              status: formData.status,
                          }
                        : declaration
                )
            );
        } else {
            // Thêm tờ khai mới
            const newDeclaration: TaxDeclaration = {
                id:
                    declarations.length > 0
                        ? Math.max(
                              ...declarations.map((item) => item.id)
                          ) + 1
                        : 1,
                taxpayer_id: taxpayerId,
                tax_period: formData.tax_period,
                total_income: 0,
                total_deduction: 0,
                taxable_income: 0,
                tax_amount: 0,
                status: formData.status,
                created_at: new Date().toISOString().slice(0, 10),
            };

            setDeclarations((prev) => [...prev, newDeclaration]);
        }

        setIsFormOpen(false);
        setEditingId(null);
        setFormData(INITIAL_FORM_DATA);
    };

    // Xóa tờ khai
    const handleDeleteDeclaration = (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this tax declaration?"
        );

        if (!confirmed) return;

        setDeclarations((prev) =>
            prev.filter((declaration) => declaration.id !== id)
        );
    };

    // Đóng form
    const handleCancel = () => {
        setIsFormOpen(false);
        setEditingId(null);
        setFormData(INITIAL_FORM_DATA);
    };

    // Hiển thị màu trạng thái
    const getStatusStyle = (status: string) => {
        switch (status) {
            case "Submitted":
                return "bg-blue-50 text-blue-700";

            case "Approved":
                return "bg-green-50 text-green-700";

            case "Rejected":
                return "bg-red-50 text-red-700";

            default:
                return "bg-slate-100 text-slate-700";
        }
    };

    return (
        <div className="space-y-6">
            {/* Page heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Tax Declarations
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage personal income tax declarations.
                    </p>
                </div>

                <button
                    onClick={handleOpenAddForm}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Declaration
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Total Declarations
                    </p>

                    <p className="mt-2 text-2xl font-bold text-slate-800">
                        {declarations.length}
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Submitted
                    </p>

                    <p className="mt-2 text-2xl font-bold text-blue-600">
                        {
                            declarations.filter(
                                (item) => item.status === "Submitted"
                            ).length
                        }
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Approved
                    </p>

                    <p className="mt-2 text-2xl font-bold text-green-600">
                        {
                            declarations.filter(
                                (item) => item.status === "Approved"
                            ).length
                        }
                    </p>
                </div>
            </div>

            {/* Declaration table */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 p-5">
                    <div className="relative max-w-md">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            placeholder="Search declarations..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">
                                    Taxpayer
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Tax Period
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Total Income
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Taxable Income
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Tax Amount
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
                            {filteredDeclarations.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-6 py-12 text-center text-slate-500"
                                    >
                                        No declarations found.
                                    </td>
                                </tr>
                            )}

                            {filteredDeclarations.map((declaration) => (
                                <tr
                                    key={declaration.id}
                                    className="transition hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {getTaxpayerName(
                                            declaration.taxpayer_id
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {declaration.tax_period}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {formatCurrency(
                                            declaration.total_income
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {formatCurrency(
                                            declaration.taxable_income
                                        )}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {formatCurrency(
                                            declaration.tax_amount
                                        )}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                                                declaration.status
                                            )}`}
                                        >
                                            {declaration.status}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() =>
                                                    handleEditDeclaration(
                                                        declaration
                                                    )
                                                }
                                                title="Edit"
                                                className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDeleteDeclaration(
                                                        declaration.id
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
                    Showing {filteredDeclarations.length} of{" "}
                    {declarations.length} declarations
                </div>
            </div>

            {/* Add / Edit modal */}
            {isFormOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <div className="flex items-center gap-2">
                                <FileText
                                    size={20}
                                    className="text-blue-600"
                                />

                                <h2 className="text-lg font-semibold text-slate-800">
                                    {editingId !== null
                                        ? "Edit Declaration"
                                        : "Add Declaration"}
                                </h2>
                            </div>

                            <button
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
                            {/* Taxpayer */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Taxpayer
                                </label>

                                <select
                                    name="taxpayer_id"
                                    value={formData.taxpayer_id}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                >
                                    <option value="">
                                        Select taxpayer
                                    </option>

                                    {taxpayers.map((taxpayer) => (
                                        <option
                                            key={taxpayer.id}
                                            value={taxpayer.id}
                                        >
                                            {taxpayer.full_name} (
                                            {taxpayer.tax_code})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Tax period */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Tax Period
                                </label>

                                <input
                                    type="number"
                                    name="tax_period"
                                    value={formData.tax_period}
                                    onChange={handleInputChange}
                                    placeholder="Example: 2026"
                                    min="2000"
                                    max="2100"
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Status */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                >
                                    <option value="Draft">Draft</option>
                                    <option value="Submitted">
                                        Submitted
                                    </option>
                                    <option value="Approved">
                                        Approved
                                    </option>
                                    <option value="Rejected">
                                        Rejected
                                    </option>
                                </select>
                            </div>

                            <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                                Income, deductions and tax amounts will be
                                calculated by the system.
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
                                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                                >
                                    {editingId !== null
                                        ? "Save Changes"
                                        : "Add Declaration"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TaxDeclarations;
