import { useState } from "react";

// Define taxpayer data structure
interface Taxpayer {
    id: number;
    tax_code: string;
    full_name: string;
    date_of_birth: string;
    id_number: string;
    address: string;
    phone: string;
    email: string;
}

// Define form data structure
interface TaxpayerFormData {
    tax_code: string;
    full_name: string;
    date_of_birth: string;
    id_number: string;
    address: string;
    phone: string;
    email: string;
}

const INITIAL_FORM_DATA: TaxpayerFormData = {
    tax_code: "",
    full_name: "",
    date_of_birth: "",
    id_number: "",
    address: "",
    phone: "",
    email: "",
};

function Taxpayers() {
    // Taxpayer list
    const [taxpayers, setTaxpayers] = useState<Taxpayer[]>([
        {
            id: 1,
            tax_code: "TAX001",
            full_name: "Nguyen Van An",
            date_of_birth: "1995-05-10",
            id_number: "001234567890",
            address: "Hanoi",
            phone: "0901234567",
            email: "an@example.com",
        },
        {
            id: 2,
            tax_code: "TAX002",
            full_name: "Tran Thi Binh",
            date_of_birth: "1998-08-15",
            id_number: "002345678901",
            address: "Hanoi",
            phone: "0912345678",
            email: "binh@example.com",
        },
        {
            id: 3,
            tax_code: "TAX003",
            full_name: "Le Van Cuong",
            date_of_birth: "1990-12-20",
            id_number: "003456789012",
            address: "Hai Phong",
            phone: "0923456789",
            email: "cuong@example.com",
        },
    ]);

    // Search state
    const [searchTerm, setSearchTerm] = useState("");

    // Form visibility state
    const [showForm, setShowForm] = useState(false);

    // Editing taxpayer ID
    const [editingId, setEditingId] = useState<number | null>(null);

    // Form data
    const [formData, setFormData] =
        useState<TaxpayerFormData>(INITIAL_FORM_DATA);

    // Filter taxpayers
    const filteredTaxpayers = taxpayers.filter((taxpayer) => {
        const search = searchTerm.toLowerCase().trim();

        return (
            taxpayer.tax_code.toLowerCase().includes(search) ||
            taxpayer.full_name.toLowerCase().includes(search)
        );
    });

    // Handle input changes
    const handleInputChange = (
        field: keyof TaxpayerFormData,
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
    const handleEditTaxpayer = (taxpayer: Taxpayer) => {
        setEditingId(taxpayer.id);

        setFormData({
            tax_code: taxpayer.tax_code,
            full_name: taxpayer.full_name,
            date_of_birth: taxpayer.date_of_birth,
            id_number: taxpayer.id_number,
            address: taxpayer.address,
            phone: taxpayer.phone,
            email: taxpayer.email,
        });

        setShowForm(true);
    };

    // Add or Update taxpayer
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (editingId !== null) {
            // Update existing taxpayer
            setTaxpayers((previousTaxpayers) =>
                previousTaxpayers.map((taxpayer) =>
                    taxpayer.id === editingId
                        ? { ...taxpayer, ...formData }
                        : taxpayer
                )
            );
        } else {
            // Generate new ID
            const newId =
                taxpayers.length > 0
                    ? Math.max(
                          ...taxpayers.map((taxpayer) => taxpayer.id)
                      ) + 1
                    : 1;

            // Create new taxpayer
            const newTaxpayer: Taxpayer = {
                id: newId,
                ...formData,
            };

            setTaxpayers((previousTaxpayers) => [
                ...previousTaxpayers,
                newTaxpayer,
            ]);
        }

        // Reset and close form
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

    // Delete taxpayer
    const handleDeleteTaxpayer = (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this taxpayer?"
        );

        if (!confirmed) {
            return;
        }

        setTaxpayers((previousTaxpayers) =>
            previousTaxpayers.filter((taxpayer) => taxpayer.id !== id)
        );
    };

    return (
        <div className="space-y-6">

            {/* Page heading */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Taxpayers
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage your taxpayer information.
                    </p>
                </div>

                <button
                    onClick={handleOpenAddForm}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    + Add Taxpayer
                </button>
            </div>

            {/* Add / Edit Form */}
            {showForm && (
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-6 text-lg font-semibold text-slate-800">
                        {editingId !== null
                            ? "Edit Taxpayer"
                            : "Add New Taxpayer"}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            {/* Tax Code */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Tax Code *
                                </label>

                                <input
                                    type="text"
                                    required
                                    value={formData.tax_code}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "tax_code",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter tax code"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Full Name */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Full Name *
                                </label>

                                <input
                                    type="text"
                                    required
                                    value={formData.full_name}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "full_name",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter full name"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Date of Birth */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Date of Birth
                                </label>

                                <input
                                    type="date"
                                    value={formData.date_of_birth}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "date_of_birth",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* ID Number */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    ID Number
                                </label>

                                <input
                                    type="text"
                                    value={formData.id_number}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "id_number",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter ID number"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Phone
                                </label>

                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "phone",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter phone number"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "email",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter email"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* Address */}
                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-slate-700">
                                    Address
                                </label>

                                <input
                                    type="text"
                                    value={formData.address}
                                    onChange={(e) =>
                                        handleInputChange(
                                            "address",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter address"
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

            {/* Taxpayer Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

                {/* Table heading and search */}
                <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-semibold text-slate-800">
                            Taxpayer List
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {filteredTaxpayers.length} taxpayers found
                        </p>
                    </div>

                    <input
                        type="text"
                        placeholder="Search by tax code or name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-72"
                    />
                </div>

                {/* Table content */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">

                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-medium">
                                    Tax Code
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    Full Name
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    ID Number
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    Phone
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    Email
                                </th>

                                <th className="px-6 py-4 font-medium">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {/* Empty state */}
                            {filteredTaxpayers.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-6 py-8 text-center text-slate-500"
                                    >
                                        No taxpayers found.
                                    </td>
                                </tr>
                            )}

                            {/* Taxpayer rows */}
                            {filteredTaxpayers.map((taxpayer) => (
                                <tr
                                    key={taxpayer.id}
                                    className="hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4 font-medium text-blue-600">
                                        {taxpayer.tax_code}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {taxpayer.full_name}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {taxpayer.id_number || "-"}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {taxpayer.phone || "-"}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {taxpayer.email || "-"}
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() =>
                                                    handleEditTaxpayer(taxpayer)
                                                }
                                                className="font-medium text-blue-600 hover:text-blue-800"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDeleteTaxpayer(
                                                        taxpayer.id
                                                    )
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

export default Taxpayers;
