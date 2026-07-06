import { useEffect, useState } from "react";
import { AlertTriangle, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import Dashboard from "./components/Dashboard";
import ExpenseList from "./components/ExpenseList";
import Layout from "./components/Layout";
import Navbar from "./components/Navbar";
import ExpenseForm from "./components/ExpenseForm";

import type { Expense } from "./api/expenses";
import { expenseApi } from "./api/expenses";

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const [activeTab, setActiveTab] = useState<"dashboard" | "expenses">(
    "dashboard",
  );

  useEffect(() => {
    loadExpenses();
  }, []);

  async function loadExpenses() {
    try {
      setLoading(true);

      const data = await expenseApi.getAll();

      setExpenses(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load expenses.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(expense: Omit<Expense, "id">) {
    await expenseApi.create(expense);

    await loadExpenses();

    setShowForm(false);
  }

  async function handleUpdate(expense: Omit<Expense, "id">) {
    if (!editingExpense) return;

    await expenseApi.update(editingExpense.id!, expense);

    setEditingExpense(null);

    setShowForm(false);

    await loadExpenses();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete expense?")) return;

    await expenseApi.delete(id);

    await loadExpenses();
  }

  function handleEdit(expense: Expense) {
    setEditingExpense(expense);

    setShowForm(true);
  }

  function handleCancel() {
    setEditingExpense(null);

    setShowForm(false);
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex min-h-screen items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-8"
          >
            <div className="relative flex h-24 w-24 items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
                className="absolute h-24 w-24 rounded-full border-4 border-cyan-500/80 border-t-transparent"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute h-16 w-16 rounded-full border-4 border-fuchsia-400/60 border-b-transparent"
              />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                className="absolute h-28 w-28 rounded-full bg-cyan-500/20 blur-2xl"
              />
            </div>

            <motion.h2
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="bg-gradient-to-r from-cyan-300 via-sky-200 to-fuchsia-300 bg-clip-text text-2xl font-bold text-transparent"
            >
              Loading Expenses...
            </motion.h2>

            <p className="text-sm text-white/40">
              Fetching your latest financial data
            </p>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onAddExpense={() => setShowForm(true)}
      />

      <div className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-6 mt-6 overflow-hidden rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 pr-12 backdrop-blur-xl shadow-[0_8px_30px_-8px_rgba(244,63,94,0.35)]"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-300" />
                <p className="text-sm text-rose-100">{error}</p>
              </div>
              <button
                onClick={() => setError("")}
                className="absolute right-3 top-3 rounded-lg p-1 text-rose-200/70 transition hover:bg-rose-400/20 hover:text-rose-100"
                aria-label="Dismiss error"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6"
          >
            {activeTab === "dashboard" ? (
              <Dashboard expenses={expenses} />
            ) : (
              <ExpenseList
                expenses={expenses}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <>
        {/* Animated Glow */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.35, 0.65, 0.35],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
          className="fixed bottom-8 right-8 z-40 h-20 w-20 rounded-full bg-blue-500 blur-3xl"
        />

        {/* Floating Action Button */}
        <motion.button
          whileHover={{
            scale: 1.12,
            rotate: 90,
            boxShadow: "0px 0px 45px rgba(59,130,246,.8)",
          }}
          whileTap={{
            scale: 0.92,
          }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 18,
          }}
          onClick={() => setShowForm(true)}
          className="fixed bottom-10 right-10 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-400 text-white shadow-2xl"
        >
          <Plus size={30} strokeWidth={2.5} />
        </motion.button>
      </>

      <AnimatePresence>
        {showForm && (
          <ExpenseForm
            expense={editingExpense}
            onSubmit={editingExpense ? handleUpdate : handleCreate}
            onCancel={handleCancel}
          />
        )}
      </AnimatePresence>
    </Layout>
  );
}