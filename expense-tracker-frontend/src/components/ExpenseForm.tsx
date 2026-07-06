import { useEffect, useState } from "react";
import type { Expense } from "../api/expenses";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  IndianRupee,
  StickyNote,
  Tag,
  Type,
} from "lucide-react";

interface ExpenseFormProps {
  expense?: Expense | null;
  onSubmit: (expense: Omit<Expense, "id">) => void;
  onCancel: () => void;
}

export default function ExpenseForm({
  expense,
  onSubmit,
  onCancel,
}: ExpenseFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    note: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (expense) {
      setFormData({
        title: expense.title,
        category: expense.category,
        amount: expense.amount.toString(),
        date: expense.date,
        note: expense.note || "",
      });
    }
  }, [expense]);

  // ---- Backend logic untouched ----
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim())
      newErrors.title = "Title is required";

    if (!formData.category.trim())
      newErrors.category = "Category is required";

    if (!formData.amount || Number(formData.amount) <= 0)
      newErrors.amount = "Enter a valid amount";

    if (!formData.date)
      newErrors.date = "Date is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (!validate()) {
      setShake(true);
      setTimeout(() => setShake(false), 420);
      return;
    }

    onSubmit({
      title: formData.title,
      category: formData.category,
      amount: Number(formData.amount),
      date: formData.date,
      note: formData.note || undefined,
    });
  };
  // ---- End backend logic ----

  const inputBase =
    "w-full h-14 rounded-xl border bg-white/[0.05] px-4 py-3 pl-12 text-[15px] text-white placeholder:text-white/30 outline-none backdrop-blur-xl transition-all duration-300 focus:bg-white/[0.09]";

  const fieldWrap = (hasError: boolean) =>
    `${inputBase} ${
      hasError
        ? "border-rose-400/60 focus:border-rose-400 focus:shadow-[0_0_0_4px_rgba(244,63,94,0.12)]"
        : "border-white/10 focus:border-white/30 focus:shadow-[0_0_0_4px_rgba(255,255,255,0.08)]"
    }`;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onCancel();
      }}
    >
      <DialogContent
        className="max-h-[90vh] w-[92vw] overflow-y-auto border-none bg-transparent p-0 shadow-none sm:max-w-[720px]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            x: shake ? [0, -8, 8, -6, 6, -2, 2, 0] : 0,
          }}
          transition={{
            duration: shake ? 0.42 : 0.4,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative mx-auto overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.06] p-8 shadow-[0_20px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:p-10"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white sm:text-3xl">
              {expense ? "Edit Expense" : "Add New Expense"}
            </DialogTitle>
            <p className="mt-2 text-sm text-white/40">
              {expense
                ? "Update the details below"
                : "Fill in the details to log a new expense"}
            </p>
          </DialogHeader>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
            noValidate
          >
            {/* Title */}
            <div>
              <label className="mb-2.5 block text-sm font-medium text-white/70">
                Title
              </label>
              <div className="relative">
                <Type className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                <input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g. Lunch with team"
                  className={fieldWrap(!!errors.title)}
                />
              </div>
              <AnimatePresence>
                {errors.title && (
                  <motion.p
                    initial={{ opacity: 0, y: -4, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.title}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Category */}
            <div>
              <label className="mb-2.5 block text-sm font-medium text-white/70">
                Category
              </label>
              <div className="relative">
                <Tag className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                <input
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  placeholder="Food, Shopping..."
                  className={fieldWrap(!!errors.category)}
                />
              </div>
              <AnimatePresence>
                {errors.category && (
                  <motion.p
                    initial={{ opacity: 0, y: -4, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.category}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Amount + Date */}
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2.5 block text-sm font-medium text-white/70">
                  Amount
                </label>
                <div className="relative">
                  <IndianRupee className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                  <input
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    placeholder="0.00"
                    className={fieldWrap(!!errors.amount)}
                  />
                </div>
                <AnimatePresence>
                  {errors.amount && (
                    <motion.p
                      initial={{ opacity: 0, y: -4, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.amount}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <label className="mb-2.5 block text-sm font-medium text-white/70">
                  Date
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className={`${fieldWrap(!!errors.date)} [color-scheme:dark]`}
                  />
                </div>
                <AnimatePresence>
                  {errors.date && (
                    <motion.p
                      initial={{ opacity: 0, y: -4, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.date}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Note */}
            <div>
              <label className="mb-2.5 block text-sm font-medium text-white/70">
                Note
              </label>
              <div className="relative">
                <StickyNote className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-white/30" />
                <textarea
                  rows={4}
                  value={formData.note}
                  onChange={(e) =>
                    setFormData({ ...formData, note: e.target.value })
                  }
                  placeholder="Optional note..."
                  className={`${fieldWrap(false)} h-auto min-h-[112px] resize-none py-3.5`}
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse justify-end gap-3 pt-4 sm:flex-row">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onCancel}
                className="rounded-2xl border border-white/10 bg-white/5 px-7 py-3.5 text-base font-medium text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
              >
                Cancel
              </motion.button>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-xl transition hover:bg-white/20"
              >
                <span className="relative z-10">
                  {expense ? "Update Expense" : "Create Expense"}
                </span>
              </motion.button>
            </div>
          </motion.form>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}