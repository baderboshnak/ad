import React, { useMemo, useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

// ======= Luxury Tech – Gym Admin Prototype (Hardcoded, No Backend) =======
// Vertical: GYM & FITNESS STUDIO + E‑COM (selling gym stuff)
// Advanced single-file React component. Black + Gold palette.
// What it shows (all hardcoded):
// 1) Global shell with sidebar, topbar search, theme toggle, toasts
// 2) Dashboard overview (KPIs + revenue/month + class mix + paid vs unpaid + low stock)
// 3) Members: search, filter (active/paused/expired), add member modal, export CSV
// 4) Bookings (classes/PT): filters (date/status/text), sort, pagination, add-booking modal, export CSV
// 5) Payments: sort, filter (paid/unpaid/method), KPI totals, add-payment modal, export CSV
// 6) Inventory (gym store): search, sort, add-product modal, low-stock badge, export CSV
// Tip: Record 2–3s clips per section for your ad.

export default function LuxuryTechAdminPrototype() {
  // ======= Theme / Palette =======
  const [dark, setDark] = useState(true);
  const GOLD = "#f5c542";
  const GOLD_SOFT = "#e2b93b";
  const GREEN_OK = "#22c55e";
  const RED_NO = "#ef4444";
  const DARK = dark ? "#0b0b0c" : "#f7f7f8";
  const DARK_CARD = dark ? "#111113" : "#ffffff";
  const TEXT = dark ? "#f8f8f8" : "#171717";
  const MUTED = dark ? "#a3a3a3" : "#666";

  // ======= Hardcoded Data (Gym Focus) =======
  const initialProducts = [
    { id: 1, name: "Whey Protein 2kg", price: 219, stock: 8, category: "Supplements" },
    { id: 2, name: "Creatine Monohydrate 300g", price: 129, stock: 15, category: "Supplements" },
    { id: 3, name: "Adjustable Dumbbells (Pair)", price: 799, stock: 4, category: "Equipment" },
    { id: 4, name: "Yoga Mat – Pro", price: 149, stock: 25, category: "Equipment" },
    { id: 5, name: "Gym T‑Shirt – Black/Gold", price: 99, stock: 18, category: "Apparel" },
    { id: 6, name: "Monthly Membership – VIP", price: 299, stock: 9999, category: "Memberships" },
    { id: 7, name: "Pre‑Workout 250g", price: 139, stock: 6, category: "Supplements" },
    { id: 8, name: "Resistance Bands Set", price: 119, stock: 3, category: "Equipment" },
  ];

  const initialMembers = [
    { id: 7001, name: "Ahmad Salim", plan: "VIP Monthly", status: "active", start: "2025-08-01", end: "2025-10-01", nextBilling: "2025-10-01" },
    { id: 7002, name: "Rana Ali", plan: "Standard Monthly", status: "active", start: "2025-07-15", end: "2025-10-15", nextBilling: "2025-10-15" },
    { id: 7003, name: "Yousef N.", plan: "Student", status: "paused", start: "2025-06-01", end: "2025-09-01", nextBilling: "2025-10-01" },
    { id: 7004, name: "Ido Ben", plan: "PT Bundle (10)", status: "active", start: "2025-09-10", end: "2025-12-10", nextBilling: "—" },
    { id: 7005, name: "Hanan O.", plan: "Standard Monthly", status: "expired", start: "2025-05-01", end: "2025-08-01", nextBilling: "—" },
    { id: 7006, name: "Shachar V.", plan: "VIP Monthly", status: "active", start: "2025-09-01", end: "2025-10-01", nextBilling: "2025-10-01" },
    { id: 7007, name: "Irena K.", plan: "Standard Monthly", status: "active", start: "2025-08-20", end: "2025-09-20", nextBilling: "2025-09-20" },
    { id: 7008, name: "Bader H.", plan: "PT Bundle (5)", status: "active", start: "2025-09-05", end: "2025-11-05", nextBilling: "—" },
    { id: 7009, name: "Helal A.", plan: "VIP Monthly", status: "active", start: "2025-09-01", end: "2025-10-01", nextBilling: "2025-10-01" },
    { id: 7010, name: "Ori L.", plan: "Standard Monthly", status: "paused", start: "2025-07-10", end: "2025-10-10", nextBilling: "2025-10-10" },
  ];

  const initialBookings = [
    { id: 101, member: "Ahmad Salim", service: "PT – Strength", date: "2025-09-24", time: "17:00", status: "confirmed" },
    { id: 102, member: "Rana Ali", service: "Group – HIIT", date: "2025-09-25", time: "12:30", status: "pending" },
    { id: 103, member: "Yousef N.", service: "Group – Spinning", date: "2025-09-26", time: "21:00", status: "confirmed" },
    { id: 104, member: "Ido Ben", service: "PT – Mobility", date: "2025-09-27", time: "15:15", status: "cancelled" },
    { id: 105, member: "Hanan O.", service: "Open Gym", date: "2025-09-27", time: "10:00", status: "confirmed" },
    { id: 106, member: "Shachar V.", service: "Group – CrossFit", date: "2025-09-28", time: "18:30", status: "pending" },
    { id: 107, member: "Irena K.", service: "PT – Cardio", date: "2025-09-28", time: "19:30", status: "confirmed" },
    { id: 108, member: "Bader H.", service: "Group – Yoga", date: "2025-09-29", time: "08:00", status: "confirmed" },
    { id: 109, member: "Helal A.", service: "PT – Powerlifting", date: "2025-09-29", time: "20:00", status: "confirmed" },
    { id: 110, member: "Ori L.", service: "Group – Pilates", date: "2025-09-30", time: "09:30", status: "pending" },
  ];

  const initialPayments = [
    { id: "P-001", customer: "Ahmad Salim", method: "Card", amount: 3299, status: "paid", date: "2025-09-20" },
    { id: "P-002", customer: "Rana Ali", method: "Cash", amount: 149, status: "unpaid", date: "2025-09-21" },
    { id: "P-003", customer: "Yousef N.", method: "Transfer", amount: 2499, status: "paid", date: "2025-09-21" },
    { id: "P-004", customer: "Ido Ben", method: "Card", amount: 199, status: "unpaid", date: "2025-09-22" },
    { id: "P-005", customer: "Helal A.", method: "Card", amount: 3299, status: "paid", date: "2025-09-22" },
    { id: "P-006", customer: "Bader H.", method: "Transfer", amount: 700, status: "paid", date: "2025-09-22" },
    { id: "P-007", customer: "Irena K.", method: "Cash", amount: 129, status: "unpaid", date: "2025-09-23" },
  ];

  const revenueByMonth = [
    { month: "May", revenue: 5800 },
    { month: "Jun", revenue: 7200 },
    { month: "Jul", revenue: 6900 },
    { month: "Aug", revenue: 8100 },
    { month: "Sep", revenue: 9800 },
  ];

  const classesMix = [
    { name: "PT", value: 44 },
    { name: "Group", value: 38 },
    { name: "Open Gym", value: 12 },
    { name: "Other", value: 6 },
  ];

  const [products, setProducts] = useState(initialProducts);
  const [members, setMembers] = useState(initialMembers);
  const [bookings, setBookings] = useState(initialBookings);
  const [payments, setPayments] = useState(initialPayments);

  const [tab, setTab] = useState("dashboard");
  const [q, setQ] = useState(""); // global search

  // ======= Toasts =======
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);
  const notify = (msg) => setToast({ id: Date.now(), msg });

  // ======= KPIs =======
  const kpis = useMemo(() => {
    const totalRevenue = payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0);
    const totalBookings = bookings.length;
    const paidCount = payments.filter((p) => p.status === "paid").length;
    const unpaidCount = payments.filter((p) => p.status === "unpaid").length;
    const lowStock = products.filter((p) => p.stock <= 5).length;
    const activeMembers = members.filter((m) => m.status === "active").length;
    return { totalRevenue, totalBookings, paidCount, unpaidCount, lowStock, activeMembers };
  }, [payments, bookings, products, members]);

  // ======= Helpers =======
  const Badge = ({ color, children }) => (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium`} style={{ background: `${color}20`, color }}>
      {children}
    </span>
  );

  const Card = ({ title, right, children }) => (
    <div className="rounded-2xl p-5 shadow-lg" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30` }}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold" style={{ color: GOLD }}>{title}</h3>
        {right}
      </div>
      {children}
    </div>
  );

  const SectionTitle = ({ children }) => (
    <h2 className="text-xl font-bold tracking-wide mb-2" style={{ color: GOLD }}>{children}</h2>
  );

  const TableHeaderCell = ({ label, sortKey, sortState, onSort }) => {
    const active = sortState.key === sortKey;
    const dir = sortState.dir;
    return (
      <th className="py-2 pr-4 cursor-pointer select-none" onClick={() => onSort(sortKey)} title="Sort">
        <span className="inline-flex items-center gap-2">
          {label}
          {active && <span style={{ color: MUTED, fontSize: 12 }}>{dir === "asc" ? "▲" : "▼"}</span>}
        </span>
      </th>
    );
  };

  function paginate(arr, page, size) { const start = (page - 1) * size; return arr.slice(start, start + size); }
  function downloadCSV(filename, rows) {
    const csv = rows.map((r) => Object.values(r).map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url);
  }

  // ======= Dashboard =======
  function DashboardView() {
    const paidVsUnpaidDaily = [
      { day: "Mon", paid: 6, unpaid: 2 },
      { day: "Tue", paid: 7, unpaid: 3 },
      { day: "Wed", paid: 5, unpaid: 2 },
      { day: "Thu", paid: 9, unpaid: 1 },
      { day: "Fri", paid: 10, unpaid: 1 },
    ];

    return (
      <div className="space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card title="Active Members" right={<Badge color={GOLD}>Gym</Badge>}>
            <div className="text-3xl font-bold">{kpis.activeMembers}</div>
            <div className="text-sm mt-1" style={{ color: MUTED }}>Memberships running</div>
          </Card>
          <Card title="Revenue (Paid)" right={<Badge color={GOLD}>This Month</Badge>}>
            <div className="text-3xl font-bold">₪{kpis.totalRevenue.toLocaleString()}</div>
            <div className="text-sm mt-1" style={{ color: MUTED }}>From memberships + store</div>
          </Card>
          <Card title="Bookings" right={<Badge color={GOLD_SOFT}>Classes/PT</Badge>}>
            <div className="text-3xl font-bold">{kpis.totalBookings}</div>
            <div className="text-sm mt-1" style={{ color: MUTED }}>Upcoming & recent</div>
          </Card>
          <Card title="Payments" right={<Badge color={GOLD_SOFT}>Status</Badge>}>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: GREEN_OK }}></span><span>Paid: {kpis.paidCount}</span></div>
              <div className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: RED_NO }}></span><span>Unpaid: {kpis.unpaidCount}</span></div>
            </div>
            <div className="text-sm mt-1" style={{ color: MUTED }}>Cash • card • transfer</div>
          </Card>
          <Card title="Low Stock" right={<Badge color={kpis.lowStock > 0 ? RED_NO : GREEN_OK}>{kpis.lowStock > 0 ? `${kpis.lowStock} alerts` : "OK"}</Badge>}>
            <ul className="space-y-2">
              {products.filter((p) => p.stock <= 5).map((p) => (
                <li key={p.id} className="flex items-center justify-between">
                  <span>{p.name}</span>
                  <Badge color={RED_NO}>Only {p.stock} left</Badge>
                </li>
              ))}
              {products.filter((p) => p.stock <= 5).length === 0 && (
                <li className="text-sm" style={{ color: MUTED }}>All good. No low-stock items.</li>
              )}
            </ul>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Card title="Revenue by Month">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByMonth}>
                  <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#222" : "#eee"} />
                  <XAxis dataKey="month" stroke={MUTED} />
                  <YAxis stroke={MUTED} />
                  <Tooltip cursor={{ fill: dark ? "#111" : "#f6f6f6" }} contentStyle={{ background: DARK_CARD, border: `1px solid ${GOLD}40`, color: TEXT }} />
                  <Legend wrapperStyle={{ color: TEXT }} />
                  <Bar dataKey="revenue" fill={GOLD} radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Classes / PT Mix" right={<Badge color={GOLD}>This Week</Badge>}>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={classesMix} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                    {classesMix.map((_, idx) => (
                      <Cell key={`c-${idx}`} fill={idx % 2 === 0 ? GOLD : GOLD_SOFT} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: GOLD, border: `1px solid ${GOLD}40`, color: TEXT }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Payments – Paid vs Unpaid (Daily)">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[{day:"Mon",paid:6,unpaid:2},{day:"Tue",paid:7,unpaid:3},{day:"Wed",paid:5,unpaid:2},{day:"Thu",paid:9,unpaid:1},{day:"Fri",paid:10,unpaid:1}]}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={dark ? "#222" : "#eee"} />
                  <XAxis dataKey="day" stroke={MUTED} />
                  <YAxis stroke={MUTED} />
                  <Tooltip contentStyle={{ background: DARK_CARD, border: `1px solid ${GOLD}40`, color: TEXT }} />
                  <Legend />
                  <Line dataKey="paid" stroke={GOLD} strokeWidth={2} />
                  <Line dataKey="unpaid" stroke={RED_NO} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // ======= Members =======
  function MembersView() {
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState({ key: "name", dir: "asc" });
    const filtered = useMemo(() => {
      return members
        .filter((m) => (status === "all" ? true : m.status === status))
        .filter((m) => (q ? `${m.name} ${m.plan}`.toLowerCase().includes(q.toLowerCase()) : true))
        .sort((a, b) => {
          const vA = a[sort.key]; const vB = b[sort.key];
          if (vA < vB) return sort.dir === "asc" ? -1 : 1;
          if (vA > vB) return sort.dir === "asc" ? 1 : -1; return 0;
        });
    }, [members, status, q, sort]);

    const [open, setOpen] = useState(false);
    const [draft, setDraft] = useState({ name: "", plan: "Standard Monthly", status: "active", start: "", end: "", nextBilling: "" });
    const addMember = () => {
      const id = Math.max(...members.map((m) => m.id)) + 1;
      setMembers((prev) => [...prev, { id, ...draft }]);
      setOpen(false); setDraft({ name: "", plan: "Standard Monthly", status: "active", start: "", end: "", nextBilling: "" });
      notify("Member added");
    };

    function onSort(key) { setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" })); }

    return (
      <div className="space-y-4">
        <SectionTitle>Members </SectionTitle>
        <Card
          title="Filters & Actions"
          right={
            <div className="flex items-center gap-2">
              <button className="rounded-xl px-3 py-1 text-sm" style={{ background: `${GOLD}20`, color: GOLD }} onClick={() => setOpen(true)}>Add Member</button>
              <button className="rounded-xl px-3 py-1 text-sm" style={{ background: `${GOLD}20`, color: GOLD }} onClick={() => downloadCSV("members.csv", filtered)}>Export CSV</button>
            </div>
          }
        >
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
            <div>
              <label className="block mb-1" style={{ color: MUTED }}>Status</label>
              <select className="w-full rounded-xl px-3 py-2" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}30` }} value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="expired">Expired</option>
              </select>
            </div>
            <div className="md:col-span-2 flex items-end">
              <div className="text-sm" style={{ color: MUTED }}>
                <Badge color={GOLD}>{filtered.length}</Badge> members
              </div>
            </div>
          </div>
        </Card>

        <Card title="Members List">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b" style={{ borderColor: dark ? "#1f1f22" : "#eee" }}>
                  <TableHeaderCell label="Name" sortKey="name" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Plan" sortKey="plan" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Status" sortKey="status" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Start" sortKey="start" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="End" sortKey="end" sortState={sort} onSort={onSort} />
                  <th className="py-2 pr-4">Next Billing</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => (
                  <tr key={m.id} className="border-b border-neutral-900/60">
                    <td className="py-3 pr-4">{m.name}</td>
                    <td className="py-3 pr-4">{m.plan}</td>
                    <td className="py-3 pr-4">{m.status === "active" ? <Badge color={GREEN_OK}>Active</Badge> : m.status === "paused" ? <Badge color={GOLD_SOFT}>Paused</Badge> : <Badge color={RED_NO}>Expired</Badge>}</td>
                    <td className="py-3 pr-4">{m.start}</td>
                    <td className="py-3 pr-4">{m.end}</td>
                    <td className="py-3 pr-4">{m.nextBilling}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Add Member Modal */}
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "#0008" }}>
            <div className="w-full max-w-lg rounded-2xl p-5" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}40` }}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold" style={{ color: GOLD }}>Add Member</h3>
                <button onClick={() => setOpen(false)} style={{ color: MUTED }}>✕</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <input placeholder="Name" value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <input placeholder="Plan" value={draft.plan} onChange={(e) => setDraft((d) => ({ ...d, plan: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <select value={draft.status} onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }}>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="expired">Expired</option>
                </select>
                <input type="date" placeholder="Start" value={draft.start} onChange={(e) => setDraft((d) => ({ ...d, start: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <input type="date" placeholder="End" value={draft.end} onChange={(e) => setDraft((d) => ({ ...d, end: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <input placeholder="Next Billing" value={draft.nextBilling} onChange={(e) => setDraft((d) => ({ ...d, nextBilling: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
              </div>
              <div className="flex items-center justify-end gap-2 mt-4">
                <button onClick={() => setOpen(false)} className="rounded-xl px-4 py-2" style={{ background: `${GOLD}20`, color: GOLD }}>Cancel</button>
                <button onClick={addMember} className="rounded-xl px-4 py-2 font-semibold" style={{ background: GOLD, color: "#111" }}>Save</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ======= Bookings (Classes/PT) =======
  function BookingsView() {
    const [statusFilter, setStatusFilter] = useState("all");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [page, setPage] = useState(1);
    const [sort, setSort] = useState({ key: "date", dir: "asc" });

    const filtered = useMemo(() => {
      return bookings
        .filter((b) => (statusFilter === "all" ? true : b.status === statusFilter))
        .filter((b) => (from ? b.date >= from : true))
        .filter((b) => (to ? b.date <= to : true))
        .filter((b) => (q ? `${b.member} ${b.service}`.toLowerCase().includes(q.toLowerCase()) : true))
        .sort((a, b) => {
          const vA = a[sort.key]; const vB = b[sort.key];
          if (vA < vB) return sort.dir === "asc" ? -1 : 1;
          if (vA > vB) return sort.dir === "asc" ? 1 : -1; return 0;
        });
    }, [bookings, statusFilter, from, to, q, sort]);

    const pageSize = 6; const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const pageData = paginate(filtered, page, pageSize);

    function onSort(key) { setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" })); }

    // modal
    const [open, setOpen] = useState(false);
    const [draft, setDraft] = useState({ member: "", service: "PT – Strength", date: "", time: "", status: "pending" });
    const addBooking = () => {
      const id = Math.max(...bookings.map((b) => b.id)) + 1;
      setBookings((prev) => [...prev, { id, ...draft }]);
      setOpen(false); setDraft({ member: "", service: "PT – Strength", date: "", time: "", status: "pending" });
      notify("Booking added");
    };

    return (
      <div className="space-y-4">
        <SectionTitle>Bookings (Classes / PT)</SectionTitle>
        <Card
          title="Filters & Actions"
          right={
            <div className="flex items-center gap-2">
              <button className="rounded-xl px-3 py-1 text-sm" style={{ background: `${GOLD}20`, color: GOLD }} onClick={() => setOpen(true)}>Add Booking</button>
              <button className="rounded-xl px-3 py-1 text-sm" style={{ background: `${GOLD}20`, color: GOLD }} onClick={() => downloadCSV("bookings.csv", filtered)}>Export CSV</button>
            </div>
          }
        >
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-sm">
            <div>
              <label className="block mb-1" style={{ color: MUTED }}>Status</label>
              <select className="w-full rounded-xl px-3 py-2" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}30` }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block mb-1" style={{ color: MUTED }}>From</label>
              <input type="date" className="w-full rounded-xl px-3 py-2" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}30` }} value={from} onChange={(e) => setFrom(e.target.value)} />
            </div>
            <div>
              <label className="block mb-1" style={{ color: MUTED }}>To</label>
              <input type="date" className="w-full rounded-xl px-3 py-2" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}30` }} value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className="block mb-1" style={{ color: MUTED }}>Results</label>
              <div className="flex items-center gap-2"><Badge color={GOLD}>{filtered.length}</Badge><span style={{ color: MUTED }}>items</span></div>
            </div>
          </div>
        </Card>

        <Card title="Upcoming Sessions">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b" style={{ borderColor: dark ? "#1f1f22" : "#eee" }}>
                  <TableHeaderCell label="Member" sortKey="member" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Service" sortKey="service" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Date" sortKey="date" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Time" sortKey="time" sortState={sort} onSort={onSort} />
                  <th className="py-2 pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {pageData.map((b) => (
                  <tr key={b.id} className="border-b border-neutral-900/60">
                    <td className="py-3 pr-4">{b.member}</td>
                    <td className="py-3 pr-4">{b.service}</td>
                    <td className="py-3 pr-4">{b.date}</td>
                    <td className="py-3 pr-4">{b.time}</td>
                    <td className="py-3 pr-4">{b.status === "confirmed" ? <Badge color={GREEN_OK}>Confirmed</Badge> : b.status === "pending" ? <Badge color={GOLD_SOFT}>Pending</Badge> : <Badge color={RED_NO}>Cancelled</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex items-center justify-end gap-2 mt-3 text-sm">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="rounded-xl px-3 py-1" style={{ background: `${GOLD}20`, color: GOLD }}>Prev</button>
            <span style={{ color: MUTED }}>Page {page} / {totalPages}</span>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="rounded-xl px-3 py-1" style={{ background: `${GOLD}20`, color: GOLD }}>Next</button>
          </div>
        </Card>

        {/* Add Booking Modal */}
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "#0008" }}>
            <div className="w-full max-w-lg rounded-2xl p-5" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}40` }}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold" style={{ color: GOLD }}>Add Booking</h3>
                <button onClick={() => setOpen(false)} style={{ color: MUTED }}>✕</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <input placeholder="Member" value={draft.member} onChange={(e) => setDraft((d) => ({ ...d, member: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <input placeholder="Service (PT, Group, Open Gym)" value={draft.service} onChange={(e) => setDraft((d) => ({ ...d, service: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <input type="date" value={draft.date} onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <input type="time" value={draft.time} onChange={(e) => setDraft((d) => ({ ...d, time: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <select value={draft.status} onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }}>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="flex items-center justify-end gap-2 mt-4">
                <button onClick={() => setOpen(false)} className="rounded-xl px-4 py-2" style={{ background: `${GOLD}20`, color: GOLD }}>Cancel</button>
                <button onClick={addBooking} className="rounded-xl px-4 py-2 font-semibold" style={{ background: GOLD, color: "#111" }}>Save</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ======= Payments & Inventory (unchanged logic but gym data) =======
  function PaymentsView() {
    const [methodFilter, setMethodFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [sort, setSort] = useState({ key: "date", dir: "desc" });

    const filtered = useMemo(() => {
      return payments
        .filter((p) => (methodFilter === "all" ? true : p.method === methodFilter))
        .filter((p) => (statusFilter === "all" ? true : p.status === statusFilter))
        .filter((p) => (q ? `${p.customer} ${p.id}`.toLowerCase().includes(q.toLowerCase()) : true))
        .sort((a, b) => {
          const vA = a[sort.key]; const vB = b[sort.key];
          if (vA < vB) return sort.dir === "asc" ? -1 : 1;
          if (vA > vB) return sort.dir === "asc" ? 1 : -1; return 0;
        });
    }, [payments, methodFilter, statusFilter, q, sort]);

    const paidAmt = filtered.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0);
    const unpaidAmt = filtered.filter((p) => p.status === "unpaid").reduce((s, p) => s + p.amount, 0);

    const [open, setOpen] = useState(false);
    const [draft, setDraft] = useState({ id: "", customer: "", method: "Card", amount: 0, status: "paid", date: "" });
    const addPayment = () => { const withId = draft.id || `P-${String(Math.floor(Math.random() * 900) + 100)}`; setPayments((prev) => [...prev, { ...draft, id: withId }]); setOpen(false); setDraft({ id: "", customer: "", method: "Card", amount: 0, status: "paid", date: "" }); notify("Payment added"); };
    function onSort(key) { setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" })); }
    
    function generateInvoice(p) {
  const now = new Date().toLocaleString();
  const brand = "Gym ";
  const html = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Invoice ${p.id}</title>
  <style>
    :root { --gold: ${GOLD}; }
    body { font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial; margin:0; background:#fff; color:#111; }
    .wrap { max-width: 720px; margin: 32px auto; padding: 28px; border: 1px solid #eee; border-radius: 14px; }
    .head { display:flex; justify-content:space-between; align-items:center; margin-bottom: 16px; }
    .brand { font-weight: 800; letter-spacing: .5px; }
    .badge { background: rgba(245,197,66,.15); color: var(--gold); padding: 4px 10px; border-radius: 999px; font-size:12px; border:1px solid rgba(245,197,66,.35); }
    h1 { margin: 12px 0 0 0; font-size: 26px; }
    .meta { color:#666; font-size: 13px; }
    table { width:100%; border-collapse: collapse; margin-top: 18px; }
    th, td { text-align:left; padding: 10px 12px; border-bottom:1px solid #eee; }
    th { background: #fafafa; }
    .total { font-weight: 700; }
    .pill { padding: 2px 8px; border-radius: 999px; font-size:12px; border:1px solid #eee;}
    .paid { color:#0a0; background:#e9fbe9; border-color:#c8f0c8;}
    .unpaid { color:#b00; background:#fdeaea; border-color:#f4caca;}
    .foot { margin-top: 22px; display:flex; justify-content:space-between; align-items:center; color:#666; font-size:12px;}
    .actions { margin-top: 18px; display:flex; gap:10px; }
    .btn { background: var(--gold); color:#111; border:none; padding:10px 14px; border-radius: 10px; cursor:pointer; font-weight: 700;}
    @media print { .actions { display:none } .wrap { border:none; } }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="head">
      <div>
        <div class="brand">${brand}</div>
        <h1>Invoice #${p.id}</h1>
        <div class="meta">Issued: ${now}</div>
      </div>
      
    </div>

    <table>
      <thead>
        <tr>
          <th style="width:50%">Description</th>
          <th style="width:15%">Qty</th>
          <th style="width:15%">Price</th>
          <th style="width:20%">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Gym Payment – ${p.customer} (${p.method})</td>
          <td>1</td>
          <td>₪${p.amount}</td>
          <td>₪${p.amount}</td>
        </tr>
        <tr>
          <td colspan="3" class="total">Total</td>
          <td class="total">₪${p.amount}</td>
        </tr>
      </tbody>
    </table>

    <div class="foot">
      <div>Status:
        <span class="pill ${p.status === "paid" ? "paid" : "unpaid"}">${p.status.toUpperCase()}</span>
      </div>
      <div>Customer: ${p.customer} • ${p.method} • ${p.date}</div>
    </div>

    <div class="actions">
      <button class="btn" onclick="window.print()">Print / Save as PDF</button>
      <button class="btn" id="dl">Download HTML</button>
    </div>
  </div>
  <script>
    document.getElementById('dl').addEventListener('click', () => {
      const blob = new Blob([document.documentElement.outerHTML], {type:'text/html'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'invoice-${p.id}.html'; a.click();
      URL.revokeObjectURL(url);
    });
  </script>
</body>
</html>`;

  // Open using a Blob URL (more reliable than document.write)
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const w = window.open(url, "_blank", "noopener,noreferrer");

  if (!w) {
    // popup blocked → fall back to download
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${p.id}.html`;
    a.click();
  } else {
    // clean up later
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
}


    return (
      <div className="space-y-4">
        <SectionTitle>Payments </SectionTitle>
        <Card title="Filters & Actions" right={<div className="flex items-center gap-2"><button className="rounded-xl px-3 py-1 text-sm" style={{ background: `${GOLD}20`, color: GOLD }} onClick={() => setOpen(true)}>Add Payment</button><button className="rounded-xl px-3 py-1 text-sm" style={{ background: `${GOLD}20`, color: GOLD }} onClick={() => downloadCSV("payments.csv", filtered)}>Export CSV</button></div>}>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-sm">
            <div><label className="block mb-1" style={{ color: MUTED }}>Method</label><select className="w-full rounded-xl px-3 py-2" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}30` }} value={methodFilter} onChange={(e) => setMethodFilter(e.target.value)}><option value="all">All</option><option value="Card">Card</option><option value="Cash">Cash</option><option value="Transfer">Transfer</option></select></div>
            <div><label className="block mb-1" style={{ color: MUTED }}>Status</label><select className="w-full rounded-xl px-3 py-2" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}30` }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}><option value="all">All</option><option value="paid">Paid</option><option value="unpaid">Unpaid</option></select></div>
            <div className="md:col-span-2"><label className="block mb-1" style={{ color: MUTED }}>Summary</label><div className="flex items-center gap-4"><Badge color={GREEN_OK}>Paid ₪{paidAmt}</Badge><Badge color={RED_NO}>Unpaid ₪{unpaidAmt}</Badge></div></div>
          </div>
        </Card>
        <Card title="Transactions">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b" style={{ borderColor: dark ? "#1f1f22" : "#eee" }}>
                  <TableHeaderCell label="ID" sortKey="id" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Customer" sortKey="customer" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Method" sortKey="method" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Amount" sortKey="amount" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Status" sortKey="status" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Date" sortKey="date" sortState={sort} onSort={onSort} />
                  <th className="py-2 pr-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-neutral-900/60">
                    <td className="py-3 pr-4">{p.id}</td>
                    <td className="py-3 pr-4">{p.customer}</td>
                    <td className="py-3 pr-4">{p.method}</td>
                    <td className="py-3 pr-4">₪{p.amount}</td>
                    <td className="py-3 pr-4">{p.status === "paid" ? <Badge color={GREEN_OK}>Paid</Badge> : <Badge color={RED_NO}>Unpaid</Badge>}</td>
                    <td className="py-3 pr-4">{p.date}</td>
                    <td className="py-3 pr-4">
  <button
    className="rounded-xl px-3 py-1 text-sm"
    style={{ background: `${GOLD}20`, color: GOLD, border: `1px solid ${GOLD}40` }}
    onClick={() => generateInvoice(p)}
  >
    Generate Invoice
  </button>
</td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "#0008" }}>
            <div className="w-full max-w-lg rounded-2xl p-5" style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}40` }}>
              <div className="flex items-center justify-between mb-3"><h3 className="text-lg font-semibold" style={{ color: GOLD }}>Add Payment</h3><button onClick={() => setOpen(false)} style={{ color: MUTED }}>✕</button></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <input placeholder="ID (optional)" value={draft.id} onChange={(e) => setDraft((d) => ({ ...d, id: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <input placeholder="Customer" value={draft.customer} onChange={(e) => setDraft((d) => ({ ...d, customer: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <select value={draft.method} onChange={(e) => setDraft((d) => ({ ...d, method: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }}><option>Card</option><option>Cash</option><option>Transfer</option></select>
                <input type="number" placeholder="Amount" value={draft.amount} onChange={(e) => setDraft((d) => ({ ...d, amount: Number(e.target.value) }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
                <select value={draft.status} onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }}><option value="paid">Paid</option><option value="unpaid">Unpaid</option></select>
                <input type="date" value={draft.date} onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))} className="rounded-xl px-3 py-2" style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }} />
              </div>
              <div className="flex items-center justify-end gap-2 mt-4"><button onClick={() => setOpen(false)} className="rounded-xl px-4 py-2" style={{ background: `${GOLD}20`, color: GOLD }}>Cancel</button><button onClick={addPayment} className="rounded-xl px-4 py-2 font-semibold" style={{ background: GOLD, color: "#111" }}>Save</button></div>
            </div>
          </div>
        )}
      </div>
    );
  }

  function InventoryView() {
    const [sort, setSort] = useState({ key: "name", dir: "asc" });
    const filtered = useMemo(() => {
      return products
        .filter((p) => (q ? `${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase()) : true))
        .sort((a, b) => { const vA = a[sort.key]; const vB = b[sort.key]; if (vA < vB) return sort.dir === "asc" ? -1 : 1; if (vA > vB) return sort.dir === "asc" ? 1 : -1; return 0; });
    }, [products, q, sort]);

    function onSort(key) { setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" })); }

    const [open, setOpen] = useState(false);
    const [draft, setDraft] = useState({ name: "", price: 0, stock: 0, category: "Supplements" });
    const addProduct = () => { const id = Math.max(...products.map((p) => p.id)) + 1; setProducts((prev) => [...prev, { id, ...draft }]); setOpen(false); setDraft({ name: "", price: 0, stock: 0, category: "Supplements" }); notify("Product added"); };
    function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;
  setProducts((prev) => prev.filter((p) => p.id !== id));
  notify("Product deleted");
}

    return (
      <div className="space-y-4">
        <SectionTitle>Gym Store </SectionTitle>
        <Card title="Stock Status" right={<div className="flex items-center gap-2"><button className="rounded-xl px-3 py-1 text-sm" style={{ background: `${GOLD}20`, color: GOLD }} onClick={() => setOpen(true)}>Add Product</button><button className="rounded-xl px-3 py-1 text-sm" style={{ background: `${GOLD}20`, color: GOLD }} onClick={() => downloadCSV("products.csv", filtered)}>Export CSV</button></div>}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b" style={{ borderColor: dark ? "#1f1f22" : "#eee" }}>
                  <TableHeaderCell label="Product" sortKey="name" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Category" sortKey="category" sortState={sort} onSort={onSort} />
                                    <TableHeaderCell label="Price" sortKey="price" sortState={sort} onSort={onSort} />
                  <TableHeaderCell label="Stock" sortKey="stock" sortState={sort} onSort={onSort} />
                  <th className="py-2 pr-4">Alert</th>
                  <th className="py-2 pr-4">Actions</th>

                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-neutral-900/60">
                    <td className="py-3 pr-4">{p.name}</td>
                    <td className="py-3 pr-4">{p.category}</td>
                    <td className="py-3 pr-4">₪{p.price}</td>
                    <td className="py-3 pr-4">{p.stock}</td>
                    <td className="py-3 pr-4">
                      {p.stock <= 5 ? <Badge color={RED_NO}>Low</Badge> : <Badge color={GREEN_OK}>OK</Badge>}
                    </td>
                    <td className="py-3 pr-4">
  <button
    onClick={() => deleteProduct(p.id)}
    className="rounded-xl px-3 py-1 text-sm"
    style={{ background: `${GOLD}20`, color: RED_NO, border: `1px solid ${RED_NO}40` }}
    title="Delete product"
  >
    Delete
  </button>
</td>


                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Add Product Modal */}
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "#0008" }}>
            <div
              className="w-full max-w-lg rounded-2xl p-5"
              style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}40` }}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold" style={{ color: GOLD }}>Add Product</h3>
                <button onClick={() => setOpen(false)} style={{ color: MUTED }}>✕</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <input
                  placeholder="Name"
                  value={draft.name}
                  onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                  className="rounded-xl px-3 py-2"
                  style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }}
                />
                <select
                  value={draft.category}
                  onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))}
                  className="rounded-xl px-3 py-2"
                  style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }}
                >
                  <option>Supplements</option>
                  <option>Equipment</option>
                  <option>Apparel</option>
                  <option>Memberships</option>
                </select>
                <input
                  type="number"
                  placeholder="Price"
                  value={draft.price}
                  onChange={(e) => setDraft((d) => ({ ...d, price: Number(e.target.value) }))}
                  className="rounded-xl px-3 py-2"
                  style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }}
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={draft.stock}
                  onChange={(e) => setDraft((d) => ({ ...d, stock: Number(e.target.value) }))}
                  className="rounded-xl px-3 py-2"
                  style={{ background: DARK_CARD, border: `1px solid ${GOLD}30`, color: TEXT }}
                />
              </div>
              <div className="flex items-center justify-end gap-2 mt-4">
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-2"
                  style={{ background: `${GOLD}20`, color: GOLD }}
                >
                  Cancel
                </button>
                <button
                  onClick={addProduct}
                  className="rounded-xl px-4 py-2 font-semibold"
                  style={{ background: GOLD, color: "#111" }}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ======= Shell =======
  const NavItem = ({ id, label, icon }) => (
    <button
      onClick={() => setTab(id)}
      className={`w-full text-left rounded-xl px-3 py-2 transition font-medium ${tab === id ? "" : "opacity-80"}`}
      style={{
        background: tab === id ? `${GOLD}20` : "transparent",
        color: tab === id ? GOLD : TEXT,
        border: tab === id ? `1px solid ${GOLD}40` : "1px solid transparent",
      }}
    >
      <span className="mr-2">{icon}</span>
      {label}
    </button>
  );

  return (
    <div className="min-h-screen" style={{ background: DARK, color: TEXT }}>
      {/* Topbar */}
      <div
        className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/40"
        style={{ borderBottom: `1px solid ${GOLD}30` }}
      >
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-xl" style={{ background: GOLD }} />
            
          </div>
          <div className="flex items-center gap-2">
            <input
              placeholder="Search (members, classes, payments, products)"
              className="rounded-xl px-3 py-2 text-sm w-72"
              style={{ background: DARK_CARD, color: TEXT, border: `1px solid ${GOLD}30` }}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button
              className="rounded-xl px-3 py-2 text-sm"
              style={{ background: `${GOLD}20`, color: GOLD }}
              onClick={() => setDark((d) => !d)}
              title="Toggle theme"
            >
              {dark ? "Light" : "Dark"}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-2">
          <NavItem id="dashboard" label="Dashboard" icon="🏠" />
          <NavItem id="members" label="Members" icon="👥" />
          <NavItem id="bookings" label="Bookings" icon="📅" />
          <NavItem id="payments" label="Payments" icon="💳" />
          <NavItem id="inventory" label="Gym Store" icon="🛍️" />
          
        </aside>

        {/* Main */}
        <main className="lg:col-span-9">
          {tab === "dashboard" && <DashboardView />}
          {tab === "members" && <MembersView />}
          {tab === "bookings" && <BookingsView />}
          {tab === "payments" && <PaymentsView />}
          {tab === "inventory" && <InventoryView />}

          {/* Footer note */}
          <div className="mt-10 mb-20 text-sm" style={{ color: MUTED }}>
            Tip: For the video ad, record 2–3 seconds from each tab (Dashboard → Members → Bookings → Payments → Gym Store).
            Keep the mouse steady and add your voiceover.
          </div>
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-5 right-5 rounded-xl px-4 py-3 shadow-lg"
          style={{ background: DARK_CARD, border: `1px solid ${GOLD}40`, color: TEXT }}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
