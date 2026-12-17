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
import { NavLink } from "react-router-dom";

interface MenuItem {
    label: string;
    path: string;
    icon: LucideIcon;
}

const menuItems: MenuItem[] = [
    { label: "Dashboard", path: "/", icon: LayoutDashboard },
    { label: "Taxpayers", path: "/taxpayers", icon: Users },
    { label: "Income", path: "/income", icon: Wallet },
    { label: "Dependents", path: "/dependents", icon: UserRound },
    { label: "Tax Declarations", path: "/tax-declarations", icon: FileText },
    { label: "Deductions", path: "/deductions", icon: Receipt },
    { label: "Tax Payments", path: "/tax-payments", icon: CreditCard },
    { label: "Tax Brackets", path: "/tax-brackets", icon: Layers },
];

function Sidebar() {
    return (
        <aside className="flex h-screen w-64 flex-col bg-slate-950 text-slate-300">
            {/* Logo */}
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

            {/* Navigation */}
            <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Main Menu
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                                    isActive
                                        ? "bg-blue-600 text-white"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >
                            <Icon size={19} />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            {/* Bottom section */}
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
