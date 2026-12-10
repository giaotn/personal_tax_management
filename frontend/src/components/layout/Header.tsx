
import {
    Bell,
    Search,
    ChevronDown
} from "lucide-react";

function Header() {
    return (
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
            {/* Page title */}
            <div>
                <h1 className="text-xl font-semibold text-slate-800">
                    Dashboard
                </h1>
                <p className="text-sm text-slate-500">
                    Welcome back!
                </p>
            </div>

            {/* Right section */}
            <div className="flex items-center gap-5">
                <button
                    type="button"
                    className="text-slate-500 hover:text-slate-800"
                >
                    <Search size={20} />
                </button>

                <button
                    type="button"
                    className="relative text-slate-500 hover:text-slate-800"
                >
                    <Bell size={20} />
                    <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500" />
                </button>

                <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                        TA
                    </div>

                    <div>
                        <p className="text-sm font-medium text-slate-800">
                            Tax Admin
                        </p>
                        <p className="text-xs text-slate-500">
                            Administrator
                        </p>
                    </div>

                    <ChevronDown size={16} className="text-slate-400" />
                </div>
            </div>
        </header>
    );
}

export default Header;
