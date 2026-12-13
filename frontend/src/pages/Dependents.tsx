import { useMemo, useState } from "react";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    X,
    Users,
} from "lucide-react";

// Thông tin người nộp thuế
interface Taxpayer {
    id: number;
    full_name: string;
    tax_code: string;
}

// Thông tin người phụ thuộc
interface Dependent {
    id: number;
    taxpayer_id: number;
    full_name: string;
    date_of_birth: string | null;
    relationship: string;
    identification_number: string | null;
}

// Dữ liệu form
interface DependentFormData {
    taxpayer_id: string;
    full_name: string;
    date_of_birth: string;
    relationship: string;
    identification_number: string;
}

// Giá trị mặc định của form
const INITIAL_FORM_DATA: DependentFormData = {
    taxpayer_id: "",
    full_name: "",
    date_of_birth: "",
    relationship: "",
    identification_number: "",
};

function Dependents() {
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

    // Danh sách người phụ thuộc mẫu
    const [dependents, setDependents] = useState<Dependent[]>([
        {
            id: 1,
            taxpayer_id: 1,
            full_name: "Nguyen Thi Lan",
            date_of_birth: "2015-05-12",
            relationship: "Child",
            identification_number: "012345678901",
        },
        {
            id: 2,
            taxpayer_id: 1,
            full_name: "Nguyen Van Minh",
            date_of_birth: "2018-08-20",
            relationship: "Child",
            identification_number: null,
        },
        {
            id: 3,
            taxpayer_id: 2,
            full_name: "Tran Van Nam",
            date_of_birth: "1960-03-10",
            relationship: "Parent",
            identification_number: "012345678902",
        },
    ]);

    // Từ khóa tìm kiếm
    const [searchTerm, setSearchTerm] = useState("");

    // Trạng thái hiển thị form
    const [isFormOpen, setIsFormOpen] = useState(false);

    // ID của người phụ thuộc đang được chỉnh sửa
    const [editingId, setEditingId] = useState<number | null>(null);

    // Dữ liệu form
    const [formData, setFormData] =
        useState<DependentFormData>(INITIAL_FORM_DATA);

    // Lấy tên người nộp thuế từ taxpayer_id
    const getTaxpayerName = (taxpayerId: number) => {
        const taxpayer = taxpayers.find(
            (item) => item.id === taxpayerId
        );

        return taxpayer
            ? `${taxpayer.full_name} (${taxpayer.tax_code})`
            : "Unknown";
    };

    // Lọc danh sách người phụ thuộc
    const filteredDependents = useMemo(() => {
        const keyword = searchTerm.toLowerCase().trim();

        return dependents.filter((dependent) => {
            const taxpayerName = getTaxpayerName(
                dependent.taxpayer_id
            );

            return (
                dependent.full_name.toLowerCase().includes(keyword) ||
                dependent.relationship.toLowerCase().includes(keyword) ||
                taxpayerName.toLowerCase().includes(keyword) ||
                (dependent.identification_number ?? "")
                    .toLowerCase()
                    .includes(keyword)
            );
        });
    }, [dependents, searchTerm, taxpayers]);

    // Xử lý thay đổi dữ liệu form
    const handleInputChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement
        >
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
    const handleEditDependent = (dependent: Dependent) => {
        setEditingId(dependent.id);

        setFormData({
            taxpayer_id: String(dependent.taxpayer_id),
            full_name: dependent.full_name,
            date_of_birth: dependent.date_of_birth ?? "",
            relationship: dependent.relationship,
            identification_number:
                dependent.identification_number ?? "",
        });

        setIsFormOpen(true);
    };

    // Thêm mới hoặc cập nhật người phụ thuộc
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newDependentData = {
            taxpayer_id: Number(formData.taxpayer_id),
            full_name: formData.full_name.trim(),
            date_of_birth: formData.date_of_birth || null,
            relationship: formData.relationship,
            identification_number:
                formData.identification_number.trim() || null,
        };

        if (editingId !== null) {
            // Cập nhật người phụ thuộc
            setDependents((prev) =>
                prev.map((dependent) =>
                    dependent.id === editingId
                        ? {
                              ...dependent,
                              ...newDependentData,
                          }
                        : dependent
                )
            );
        } else {
            // Thêm người phụ thuộc mới
            const newDependent: Dependent = {
                id:
                    dependents.length > 0
                        ? Math.max(
                              ...dependents.map((item) => item.id)
                          ) + 1
                        : 1,
                ...newDependentData,
            };

            setDependents((prev) => [...prev, newDependent]);
        }

        setIsFormOpen(false);
        setEditingId(null);
        setFormData(INITIAL_FORM_DATA);
    };

    // Xóa người phụ thuộc
    const handleDeleteDependent = (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this dependent?"
        );

        if (!confirmed) return;

        setDependents((prev) =>
            prev.filter((dependent) => dependent.id !== id)
        );
    };

    // Đóng form
    const handleCancel = () => {
        setIsFormOpen(false);
        setEditingId(null);
        setFormData(INITIAL_FORM_DATA);
    };

    return (
        <div className="space-y-6">
            {/* Page heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Dependents
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage taxpayer dependents and their information.
                    </p>
                </div>

                <button
                    onClick={handleOpenAddForm}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Dependent
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Total Dependents
                            </p>

                            <p className="mt-2 text-2xl font-bold text-slate-800">
                                {dependents.length}
                            </p>
                        </div>

                        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                            <Users size={24} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Taxpayers with Dependents
                            </p>

                            <p className="mt-2 text-2xl font-bold text-slate-800">
                                {
                                    new Set(
                                        dependents.map(
                                            (item) => item.taxpayer_id
                                        )
                                    ).size
                                }
                            </p>
                        </div>

                        <div className="rounded-lg bg-green-50 p-3 text-green-600">
                            <Users size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and table */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 p-5">
                    <div className="relative max-w-md">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            placeholder="Search dependents..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                </div>

                {/* Dependents table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">
                                    Full Name
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Taxpayer
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Date of Birth
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Relationship
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Identification Number
                                </th>

                                <th className="px-6 py-4 text-right font-semibold">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {filteredDependents.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-6 py-12 text-center text-slate-500"
                                    >
                                        No dependents found.
                                    </td>
                                </tr>
                            )}

                            {filteredDependents.map((dependent) => (
                                <tr
                                    key={dependent.id}
                                    className="transition hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {dependent.full_name}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {getTaxpayerName(
                                            dependent.taxpayer_id
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {dependent.date_of_birth || "-"}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                            {dependent.relationship}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {dependent.identification_number ||
                                            "-"}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() =>
                                                    handleEditDependent(
                                                        dependent
                                                    )
                                                }
                                                title="Edit"
                                                className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDeleteDependent(
                                                        dependent.id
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

                {/* Table footer */}
                <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
                    Showing {filteredDependents.length} of{" "}
                    {dependents.length} dependents
                </div>
            </div>

            {/* Add / Edit modal */}
            {isFormOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
                        {/* Modal header */}
                        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                            <h2 className="text-lg font-semibold text-slate-800">
                                {editingId !== null
                                    ? "Edit Dependent"
                                    : "Add Dependent"}
                            </h2>

                            <button
                                onClick={handleCancel}
                                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Form */}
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

                            {/* Full name */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="full_name"
                                    value={formData.full_name}
                                    onChange={handleInputChange}
                                    placeholder="Enter full name"
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Date of birth */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Date of Birth
                                </label>

                                <input
                                    type="date"
                                    name="date_of_birth"
                                    value={formData.date_of_birth}
                                    onChange={handleInputChange}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Relationship */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Relationship
                                </label>

                                <select
                                    name="relationship"
                                    value={formData.relationship}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                >
                                    <option value="">
                                        Select relationship
                                    </option>

                                    <option value="Child">Child</option>
                                    <option value="Parent">Parent</option>
                                    <option value="Spouse">Spouse</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            {/* Identification number */}
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Identification Number
                                </label>

                                <input
                                    type="text"
                                    name="identification_number"
                                    value={
                                        formData.identification_number
                                    }
                                    onChange={handleInputChange}
                                    placeholder="Enter identification number"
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
                                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                                >
                                    {editingId !== null
                                        ? "Save Changes"
                                        : "Add Dependent"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dependents;
