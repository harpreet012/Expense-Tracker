import { Button } from "@/components/ui/button";
import { Wallet, LayoutDashboard, Receipt, Plus } from "lucide-react";
import { motion } from "framer-motion";

interface NavbarProps {
  activeTab: "dashboard" | "expenses";
  setActiveTab: (tab: "dashboard" | "expenses") => void;
  onAddExpense: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  onAddExpense,
}: NavbarProps) {
  const tabs = [
    { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
    { id: "expenses" as const, label: "Expenses", icon: Receipt },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-4 z-50 mb-8 rounded-3xl border border-white/10 bg-black/30 backdrop-blur-2xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8 sm:py-5">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.08, rotate: 6 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="relative rounded-xl bg-blue-500/20 p-3"
          >
            <div className="absolute inset-0 rounded-xl bg-cyan-400/40 blur-xl transition-opacity duration-300" />
            <Wallet className="relative h-6 w-6 text-blue-300" />
          </motion.div>

          <div>
            <h1 className="bg-gradient-to-r from-cyan-300 via-sky-200 to-fuchsia-300 bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
              Expense Tracker
            </h1>
            <p className="text-xs text-white/50 sm:text-sm">
              Manage your personal finances
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="relative flex items-center gap-1 rounded-2xl border border-white/10 bg-white/5 p-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="relative rounded-xl px-4 py-2 text-sm font-medium transition-colors sm:px-5"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabPill"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-[0_4px_20px_-4px_rgba(59,130,246,0.6)]"
                    />
                  )}
                  <span
                    className={`relative z-10 flex items-center gap-2 ${
                      isActive ? "text-white" : "text-white/60 hover:text-white/90"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Button
              onClick={onAddExpense}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-[0_4px_20px_-4px_rgba(56,189,248,0.5)] hover:shadow-[0_4px_24px_-2px_rgba(217,70,239,0.4)]"
            >
              <Plus className="mr-1 h-4 w-4" />
              Add Expense
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}