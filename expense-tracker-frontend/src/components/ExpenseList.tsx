import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import type { Expense } from "../api/expenses";

import ExpenseFilters from "./ExpenseFilters";
import ExpenseTable from "./ExpenseTable";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({
  expenses,
  onEdit,
  onDelete,
}: ExpenseListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");

  const categories = useMemo(() => {
    return [...new Set(expenses.map((e) => e.category))].sort();
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    const filtered = expenses.filter((expense) => {
      const matchesSearch =
        expense.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (expense.note ?? "").toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        !categoryFilter || expense.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });

    filtered.sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }

      return b.amount - a.amount;
    });

    return filtered;
  }, [expenses, searchTerm, categoryFilter, sortBy]);

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="space-y-8"
    >
      <ExpenseFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={categories}
      />

      <ExpenseTable
        expenses={filteredExpenses}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </motion.div>
  );
}
