
function Dashboard() {
    return (
        <div>
            {/* Page heading */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">
                    Dashboard
                </h1>

                <p className="mt-2 text-slate-500">
                    Welcome to Personal Tax Management.
                </p>
            </div>

            {/* Dashboard content */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Total Taxpayers
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        1,250
                    </h2>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Total Income
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        2.5B VND
                    </h2>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Tax Declarations
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        856
                    </h2>
                </div>

                <div className="rounded-xl bg-white p-6 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Tax Payments
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-900">
                        720
                    </h2>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
