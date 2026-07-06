import { motion } from "framer-motion";
import { Pencil, Trash2, Calendar, Wallet } from "lucide-react";
import type { Expense } from "../api/expenses";

interface ExpenseTableProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const categoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case "food":
      return "bg-red-500/15 text-red-300 border border-red-400/25 shadow-[0_0_16px_-6px_rgba(248,113,113,0.5)]";
    case "transport":
      return "bg-blue-500/15 text-blue-300 border border-blue-400/25 shadow-[0_0_16px_-6px_rgba(96,165,250,0.5)]";
    case "shopping":
      return "bg-pink-500/15 text-pink-300 border border-pink-400/25 shadow-[0_0_16px_-6px_rgba(244,114,182,0.5)]";
    case "entertainment":
      return "bg-purple-500/15 text-purple-300 border border-purple-400/25 shadow-[0_0_16px_-6px_rgba(192,132,252,0.5)]";
    case "health":
      return "bg-green-500/15 text-green-300 border border-green-400/25 shadow-[0_0_16px_-6px_rgba(74,222,128,0.5)]";
    default:
      return "bg-white/10 text-white/80 border border-white/10";
  }
};

export default function ExpenseTable({
  expenses,
  onEdit,
  onDelete,
}: ExpenseTableProps) {
  if (!expenses.length) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl border border-dashed border-white/10 bg-white/5 p-16 text-center backdrop-blur-2xl"
      >
        <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-[90px]" />
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
        >
          <Wallet size={28} className="text-white/40" />
        </motion.div>

        <h2 className="relative text-2xl font-bold text-white">
          No Expenses Found
        </h2>
        <p className="relative mt-2 text-white/50">
          Start by adding your first expense.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-2xl shadow-[0_20px_60px_-24px_rgba(0,0,0,0.6)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead className="border-b border-white/10 bg-white/5">
            <tr>
              <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-wider text-white/50">
                Title
              </th>
              <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-wider text-white/50">
                Category
              </th>
              <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-wider text-white/50">
                Amount
              </th>
              <th className="px-6 py-5 text-left text-xs font-semibold uppercase tracking-wider text-white/50">
                Date
              </th>
              <th className="px-6 py-5 text-center text-xs font-semibold uppercase tracking-wider text-white/50">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((expense, index) => (
              <motion.tr
                key={expense.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: Math.min(index * 0.04, 0.4),
                  duration: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.04)" }}
                className="group border-b border-white/5 transition-colors last:border-b-0"
              >
                <td className="px-6 py-5">
                  <p className="font-semibold text-white">{expense.title}</p>
                  {expense.note && (
                    <p className="mt-1 truncate text-sm text-white/40">
                      {expense.note}
                    </p>
                  )}
                </td>

                <td className="px-6 py-5">
                  <span
                    className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${categoryColor(
                      expense.category,
                    )}`}
                  >
                    {expense.category}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-lg font-bold text-transparent">
                    ${expense.amount.toFixed(2)}
                  </span>
                </td>

                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-white/60">
                    <Calendar size={16} className="text-white/30" />
                    {new Date(expense.date).toLocaleDateString()}
                  </div>
                </td>

                <td className="px-6 py-5">
                  <div className="flex justify-center gap-2 opacity-70 transition-opacity group-hover:opacity-100">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => onEdit(expense)}
                      className="rounded-xl border border-blue-400/20 bg-blue-500/15 p-2.5 text-blue-300 transition hover:bg-blue-500 hover:text-white hover:shadow-[0_0_20px_-4px_rgba(59,130,246,0.7)]"
                      aria-label="Edit expense"
                    >
                      <Pencil size={17} />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => expense.id && onDelete(expense.id)}
                      className="rounded-xl border border-red-400/20 bg-red-500/15 p-2.5 text-red-300 transition hover:bg-red-500 hover:text-white hover:shadow-[0_0_20px_-4px_rgba(239,68,68,0.7)]"
                      aria-label="Delete expense"
                    >
                      <Trash2 size={17} />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}