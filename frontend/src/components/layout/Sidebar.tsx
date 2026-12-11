
import { useState } from "react";

import {
    LayoutDashboard,
    Users,
    Wallet,
    UserRound,
    FileText,
    Receipt,
    CreditCard,
    Layers,
    Calculator,
    Settings,
    ChevronDown
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

// Định nghĩa kiểu dữ liệu cho mỗi menu item
interface MenuItem {
    label: string;
    icon: LucideIcon;
}

// Danh sách các mục điều hướng
const menuItems: MenuItem[] = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Taxpayers", icon: Users },
    { label: "Income", icon: Wallet },
    { label: "Dependents", icon: UserRound },
    { label: "Tax Declarations", icon: FileText },
    { label: "Deductions", icon: Receipt },
    { label: "Tax Payments", icon: CreditCard },
    { label: "Tax Brackets", icon: Layers },
];

function Sidebar() {

    // Lưu mục menu đang được chọn
    const [activeItem, setActiveItem] = useState("Dashboard");

    return (
        <aside className="flex h-screen w-64 flex-col bg-slate-950 text-slate-300">

            {/* Logo và tên ứng dụng */}
            <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Calculator size={22} />
                </div>

                <div>
                    <h1 className="text-lg font-bold text-white">
                        TaxManager
                    </h1>

                    <p className="text-xs text-slate-400">
                        Personal Tax System
                    </p>
                </div>
            </div>

            {/* Danh sách menu */}
            <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">

                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Main Menu
                </p>

                {menuItems.map((item) => {

                    // Lấy component icon tương ứng
                    const Icon = item.icon;

                    // Kiểm tra menu có đang được chọn không
                    const isActive = activeItem === item.label;

                    return (
                        <button
                            key={item.label}
                            type="button"
                            onClick={() => setActiveItem(item.label)}
                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                            }`}
                        >
                            <Icon size={19} />

                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            {/* Phần cài đặt và tài khoản */}
            <div className="border-t border-slate-800 p-4">

                <button
                    type="button"
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                    <Settings size={19} />
                    <span>Settings</span>
                </button>

                <div className="mt-3 flex items-center gap-3 rounded-lg bg-slate-900 p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                        TA
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                            Tax Admin
                        </p>

                        <p className="text-xs text-slate-400">
                            Administrator
                        </p>
                    </div>

                    <ChevronDown size={16} />
                </div>
            </div>

        </aside>
    );
}

export default Sidebar;
