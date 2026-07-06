import { useMemo } from "react";
import { motion } from "framer-motion";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  LabelList,
} from "recharts";

import {
  DollarSign,
  Receipt,
  TrendingUp,
  BarChart3,
  PieChart as PieIcon,
  Activity,
} from "lucide-react";

import StatsCard from "./StatsCard";
import type { Expense } from "../api/expenses";

interface DashboardProps {
  expenses: Expense[];
}

interface ChartDatum {
  category: string;
  amount: number;
}

interface MonthlyDatum {
  month: string;
  amount: number;
}

const COLORS = [
  "#22D3EE",
  "#3B82F6",
  "#A855F7",
  "#F472B6",
  "#34D399",
  "#FBBF24",
];

const CHART_HEIGHT = 380;

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number | string;
    payload: ChartDatum | MonthlyDatum;
  }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const point = payload[0];
    const data = point.payload;
    const label = "category" in data ? data.category : data.month;
    const value = Number(point.value ?? 0);

    return (
      <div className="rounded-2xl border border-white/10 bg-slate-900/90 backdrop-blur-2xl p-4 shadow-2xl">
        <p className="text-white font-semibold">{label}</p>
        <p className="mt-2 text-cyan-400 font-bold text-lg">
          ${value.toFixed(2)}
        </p>
      </div>
    );
  }

  return null;
}

export default function Dashboard({ expenses }: DashboardProps) {
  const stats = useMemo(() => {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const count = expenses.length;

    const average = count > 0 ? total / count : 0;

    const byCategory = expenses.reduce(
      (acc, exp) => {
        acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
        return acc;
      },
      {} as Record<string, number>,
    );

    const chartData: ChartDatum[] = Object.entries(byCategory).map(
      ([category, amount]) => ({
        category,
        amount,
      }),
    );

    const monthlyData = expenses.reduce((acc, expense) => {
      const month = new Date(expense.date).toLocaleString("default", {
        month: "short",
      });

      const found = acc.find((m) => m.month === month);

      if (found) {
        found.amount += expense.amount;
      } else {
        acc.push({ month, amount: expense.amount });
      }

      return acc;
    }, [] as MonthlyDatum[]);

    return {
      total,
      count,
      average,
      chartData,
      monthlyData,
    };
  }, [expenses]);

  const hasData = expenses.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-10"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <StatsCard
          title="Total Expenses"
          value={`$${stats.total.toFixed(2)}`}
          icon={<DollarSign className="h-8 w-8 text-cyan-400" />}
        />

        <StatsCard
          title="Transactions"
          value={stats.count.toString()}
          icon={<Receipt className="h-8 w-8 text-emerald-400" />}
        />

        <StatsCard
          title="Average"
          value={`$${stats.average.toFixed(2)}`}
          icon={<TrendingUp className="h-8 w-8 text-pink-400" />}
        />
      </div>

      {hasData ? (
        <>
          <div className="grid items-stretch gap-8 lg:grid-cols-3">
            {/* ================= BAR CHART ================= */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.6 }}
              className="col-span-1 flex flex-col rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-[0_0_50px_rgba(59,130,246,.08)] transition-shadow duration-300 hover:shadow-[0_0_60px_rgba(59,130,246,.16)] sm:p-8 lg:col-span-2"
            >
              <div className="mb-8 flex items-center gap-3">
                <div className="rounded-xl bg-cyan-500/20 p-3">
                  <BarChart3 className="text-cyan-400" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white">
                    Expenses by Category
                  </h2>
                  <p className="text-sm text-white/60">
                    Category wise analytics
                  </p>
                </div>
              </div>

              <div className="flex-1">
                <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
                  <BarChart
                    data={stats.chartData}
                    margin={{ top: 28, right: 8, left: 0, bottom: 8 }}
                  >
                    <defs>
                      <linearGradient
                        id="barGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#22D3EE" />
                        <stop offset="45%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#A855F7" />
                      </linearGradient>
                      <linearGradient
                        id="barGradientHover"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#67E8F9" />
                        <stop offset="45%" stopColor="#60A5FA" />
                        <stop offset="100%" stopColor="#C084FC" />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#ffffff12"
                      strokeDasharray="5 5"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="category"
                      tick={{ fill: "#ffffff", fontSize: 13 }}
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      tick={{ fill: "#ffffff", fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                    />

                    <Tooltip
                      content={<CustomTooltip />}
                      cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    />

                    <Bar
                      dataKey="amount"
                      fill="url(#barGradient)"
                      activeBar={{ fill: "url(#barGradientHover)" }}
                      radius={[16, 16, 0, 0]}
                      maxBarSize={64}
                      animationDuration={1400}
                      animationEasing="ease-out"
                    >
                      <LabelList
                        dataKey="amount"
                        position="top"
                        
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* ================= PIE CHART ================= */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.6 }}
              className="col-span-1 flex flex-col rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-[0_0_40px_rgba(59,130,246,.08)] transition-shadow duration-300 hover:shadow-[0_0_50px_rgba(59,130,246,.16)] sm:p-8"
            >
              <div className="mb-8 flex items-center gap-3">
                <div className="rounded-xl bg-pink-500/20 p-3">
                  <PieIcon className="text-pink-400" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Distribution
                  </h2>
                  <p className="text-sm text-white/60">Spending share</p>
                </div>
              </div>

              <div className="flex flex-1 items-center">
                <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
                  <PieChart>
                    <Pie
                      data={stats.chartData}
                      dataKey="amount"
                      nameKey="category"
                      outerRadius={120}
                      innerRadius={68}
                      paddingAngle={3}
                      animationDuration={1500}
                    >
                      {stats.chartData.map((entry, index) => (
                        <Cell
                          key={entry.category}
                          fill={COLORS[index % COLORS.length]}
                          stroke="rgba(15,23,42,0.6)"
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>

                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>

          {/* ================= MONTHLY TREND ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-[0_0_40px_rgba(59,130,246,.08)] transition-shadow duration-300 hover:shadow-[0_0_50px_rgba(59,130,246,.16)] sm:p-8"
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-500/20 p-3">
                <Activity className="text-emerald-400" />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  Monthly Trend
                </h2>
                <p className="text-sm text-white/60">
                  Expense growth over months
                </p>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={320}>
              <LineChart
                data={stats.monthlyData}
                margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
              >
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#ffffff12" strokeDasharray="5 5" />

                <XAxis
                  dataKey="month"
                  tick={{ fill: "#ffffff" }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fill: "#ffffff" }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip content={<CustomTooltip />} />

                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="url(#lineGradient)"
                  strokeWidth={4}
                  dot={{ fill: "#3B82F6", r: 6 }}
                  activeDot={{ r: 9 }}
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </>
      ) : (
        /* ================= EMPTY STATE ================= */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-16 text-center backdrop-blur-xl"
        >
          <BarChart3 className="mx-auto mb-6 text-cyan-400" size={70} />

          <h2 className="text-3xl font-bold text-white">No Expenses Yet</h2>

          <p className="mt-4 text-white/60">
            Start adding expenses to unlock beautiful analytics.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}