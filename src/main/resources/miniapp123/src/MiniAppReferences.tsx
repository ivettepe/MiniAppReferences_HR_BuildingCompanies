import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Package2, PackageCheck, Truck, Bell, ChevronRight, Plus, Minus, ArrowUpRight, Factory, Layers, ClipboardCheck, Calendar, Clock, Search, QrCode, CheckCircle2, AlertTriangle, MapPin, Boxes } from "lucide-react";

// ---------- Logo (SVG) ----------
const BrandLogo: React.FC<{ className?: string }>= ({ className = "w-7 h-7" }) => (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 64 64" className="w-full h-full">
            <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
            </defs>
            <rect x="6" y="10" width="52" height="44" rx="10" fill="url(#g)"/>
            <path d="M16 44h32M16 32h32" stroke="white" strokeWidth="4" strokeLinecap="round"/>
            <path d="M22 22l10-6 10 6" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none"/>
        </svg>
    </div>
);

// ---------- Mock Data ----------
const lowStockData = [
    { name: "Плитка", qty: 14 },
    { name: "Краска", qty: 9 },
    { name: "Обои", qty: 6 },
    { name: "ГКЛ", qty: 21 },
    { name: "Смесь", qty: 5 },
];

const deliveries = [
    {
        id: "BS-452991",
        carrier: "Байкал-Сервис",
        eta: "25 авг, 18:30",
        status: "В пути",
        steps: [
            { t: "24 авг, 10:12", text: "Отгружено со склада поставщика", done: true },
            { t: "24 авг, 19:45", text: "Принято к перевозке", done: true },
            { t: "25 авг, 09:05", text: "Сортировка в узле Москва", done: true },
            { t: "25 авг, 14:20", text: "В пути к объекту", done: false },
        ],
    },
    {
        id: "BS-452812",
        carrier: "Байкал-Сервис",
        eta: "26 авг, 11:00",
        status: "Ожидается",
        steps: [
            { t: "25 авг, 08:20", text: "Заказ подтверждён поставщиком", done: true },
            { t: "—", text: "Передано перевозчику", done: false },
            { t: "—", text: "В пути", done: false },
        ],
    },
];

const suppliers = [
    {
        id: "PO-11293",
        supplier: "СтройМаркет LLC",
        lines: 5,
        total: "₽ 241 200",
        eta: "27 авг",
        status: "Подтверждено",
    },
    {
        id: "PO-11288",
        supplier: "PaintPro",
        lines: 3,
        total: "₽ 89 300",
        eta: "26 авг",
        status: "Ожидает",
    },
];

// ---------- Small utility components ----------
const Badge: React.FC<{ tone?: "green" | "amber" | "blue"; children: React.ReactNode }> = ({ tone = "blue", children }) => {
    const tones: Record<string, string> = {
        green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
        amber: "bg-amber-50 text-amber-700 ring-amber-200",
        blue: "bg-sky-50 text-sky-700 ring-sky-200",
    };
    return (
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${tones[tone]}`}>{children}</span>
    );
};

const Card: React.FC<{ className?: string; children: React.ReactNode; onClick?: () => void }> = ({ className = "", children, onClick }) => (
    <div onClick={onClick} className={`rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 ${className}`}>{children}</div>
);

const SectionTitle: React.FC<{ icon?: React.ReactNode; title: string; action?: React.ReactNode }> = ({ icon, title, action }) => (
    <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            {icon}
            {title}
        </div>
        {action}
    </div>
);

// ---------- Screens ----------
const InventoryScreen: React.FC = () => {
    return (
        <div className="space-y-3">
            <Card>
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200"><Boxes className="w-5 h-5"/></div>
                    <div className="flex-1">
                        <div className="text-xs text-slate-500">Итого на складе</div>
                        <div className="flex items-baseline gap-2">
                            <div className="text-2xl font-bold">3 472</div>
                            <Badge tone="green"><ArrowUpRight className="w-3 h-3"/>+2.1%</Badge>
                        </div>
                    </div>
                    <button className="rounded-xl bg-slate-900 text-white px-3 py-2 text-xs font-medium flex items-center gap-1"><Plus className="w-3 h-3"/> Приход</button>
                </div>
            </Card>

            <Card>
                <SectionTitle icon={<ClipboardCheck className="w-4 h-4"/>} title="Реестр остатков" action={<button className="text-xs text-slate-500">Все</button>} />
                <div className="relative">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-2 flex-1 rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200"><Search className="w-4 h-4 text-slate-400"/><input className="bg-transparent outline-none w-full text-sm" placeholder="Найти материал"/></div>
                        <button className="rounded-xl px-3 py-2 ring-1 ring-slate-200 text-xs">QR <QrCode className="inline w-4 h-4 ml-1"/></button>
                    </div>
                    <ul className="divide-y divide-slate-100">
                        {[
                            { name: "Плитка керам.", code: "SKU-PLTK-30x30", qty: 14, unit: "уп.", warn: true },
                            { name: "Краска белая", code: "SKU-PNT-WHT-20L", qty: 9, unit: "вёд.", warn: true },
                            { name: "Обои винил.", code: "SKU-WALL-ROL", qty: 42, unit: "рул.", warn: false },
                            { name: "ГКЛ 12мм", code: "SKU-GKL-12", qty: 21, unit: "лист.", warn: false },
                        ].map((i, idx) => (
                            <li key={idx} className="flex items-center justify-between py-2">
                                <div>
                                    <div className="text-sm font-medium text-slate-800 flex items-center gap-2">
                                        {i.name}
                                        {i.warn && <Badge tone="amber"><AlertTriangle className="w-3 h-3"/> мало</Badge>}
                                    </div>
                                    <div className="text-xs text-slate-500">{i.code}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <div className="text-sm font-semibold">{i.qty} {i.unit}</div>
                                        <div className="text-[11px] text-slate-400">на складе</div>
                                    </div>
                                    <button className="rounded-lg ring-1 ring-slate-200 px-2 py-1 text-xs flex items-center gap-1"><Minus className="w-3 h-3"/> Списать</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </Card>

            <Card>
                <SectionTitle icon={<BarChart className="w-4 h-4"/>} title="Скоро закончится" />
                <div className="h-40 -ml-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={lowStockData}>
                            <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11 }} width={24} axisLine={false} tickLine={false} />
                            <Tooltip cursor={{ fill: "rgba(15,23,42,0.04)" }} />
                            <Bar dataKey="qty" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
};

const SuppliersScreen: React.FC = () => {
    return (
        <div className="space-y-3">
            <Card>
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200"><Factory className="w-5 h-5"/></div>
                    <div className="flex-1">
                        <div className="text-xs text-slate-500">Активные заказы</div>
                        <div className="text-2xl font-bold">{suppliers.length}</div>
                    </div>
                    <button className="rounded-xl bg-slate-900 text-white px-3 py-2 text-xs font-medium flex items-center gap-1"><Plus className="w-3 h-3"/> Новый заказ</button>
                </div>
            </Card>

            <Card>
                <SectionTitle icon={<Package2 className="w-4 h-4"/>} title="Заявки поставщикам" />
                <ul className="divide-y divide-slate-100">
                    {suppliers.map((s) => (
                        <li key={s.id} className="py-3 flex items-center justify-between">
                            <div>
                                <div className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                                    {s.id}
                                    {s.status === "Подтверждено" ? (
                                        <Badge tone="green"><CheckCircle2 className="w-3 h-3"/> {s.status}</Badge>
                                    ) : (
                                        <Badge tone="amber"><Clock className="w-3 h-3"/> {s.status}</Badge>
                                    )}
                                </div>
                                <div className="text-xs text-slate-500">{s.supplier} • позиций: {s.lines} • {s.total}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-xs text-slate-500">ETA</div>
                                <div className="text-sm font-semibold">{s.eta}</div>
                            </div>
                        </li>
                    ))}
                </ul>
            </Card>

            <Card>
                <SectionTitle icon={<PackageCheck className="w-4 h-4"/>} title="Подтверждения"
                              action={<button className="text-xs">Подробнее <ChevronRight className="inline w-3 h-3"/></button>}
                />
                <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-emerald-50 p-3 ring-1 ring-emerald-200">
                        <div className="text-xs text-emerald-600">Подтверждено</div>
                        <div className="text-2xl font-bold text-emerald-700 mt-1">12</div>
                    </div>
                    <div className="rounded-xl bg-amber-50 p-3 ring-1 ring-amber-200">
                        <div className="text-xs text-amber-600">Ожидает</div>
                        <div className="text-2xl font-bold text-amber-700 mt-1">5</div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

const DeliveryScreen: React.FC = () => {
    return (
        <div className="space-y-3">
            <Card>
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200"><Truck className="w-5 h-5"/></div>
                    <div className="flex-1">
                        <div className="text-xs text-slate-500">Отслеживание по API</div>
                        <div className="text-sm font-semibold">Байкал‑Сервис • 2 активных</div>
                    </div>
                    <button className="rounded-xl px-3 py-2 ring-1 ring-slate-200 text-xs">Импорт</button>
                </div>
            </Card>

            {deliveries.map((d) => (
                <Card key={d.id}>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm font-semibold text-slate-800">{d.id}</div>
                            <div className="text-xs text-slate-500">{d.carrier} • ETA {d.eta}</div>
                        </div>
                        {d.status === "В пути" ? (
                            <Badge tone="blue">В пути</Badge>
                        ) : (
                            <Badge tone="amber">Ожидается</Badge>
                        )}
                    </div>

                    <div className="mt-3 space-y-2">
                        {d.steps.map((s, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <div className={`mt-1 w-2 h-2 rounded-full ${s.done ? "bg-emerald-500" : "bg-slate-300"}`} />
                                <div className="flex-1">
                                    <div className="text-xs text-slate-500">{s.t}</div>
                                    <div className="text-sm text-slate-800">{s.text}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                        <MapPin className="w-4 h-4"/> Последнее событие: узел Москва
                    </div>
                </Card>
            ))}
        </div>
    );
};

// ---------- Root (phone frame + tabs) ----------
const TabButton: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center flex-1 py-2 rounded-xl ${active ? "bg-slate-900 text-white" : "text-slate-600"}`}
    >
        <div className="w-6 h-6">{icon}</div>
        <div className="text-[11px] font-medium mt-1">{label}</div>
    </button>
);

export default function MiniAppReferences() {
    const [tab, setTab] = React.useState<"inv" | "sup" | "del">("inv");

    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-slate-50 to-white flex items-center justify-center p-6">
            <div className="w-[390px] max-w-full">
                {/* Brand header */}
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <BrandLogo className="w-8 h-8"/>
                        <div>
                            <div className="text-sm font-bold tracking-tight">BuildFlow</div>
                            <div className="text-[11px] text-slate-500">Склад • Поставки • Трекинг</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Bell className="w-5 h-5 text-slate-500"/>
                        <Calendar className="w-5 h-5 text-slate-500"/>
                    </div>
                </div>

                {/* Phone frame */}
                <div className="rounded-[32px] border border-slate-200 bg-white shadow-xl overflow-hidden">
                    <div className="h-12 flex items-center justify-between px-4 border-b border-slate-100">
                        <div className="text-sm font-semibold text-slate-800">{tab === "inv" ? "Реестр остатков" : tab === "sup" ? "Поставщики" : "Доставка"}</div>
                        <div className="text-[11px] text-slate-500">v0.9 • Demo</div>
                    </div>

                    <div className="p-4">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={tab}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.18 }}
                            >
                                {tab === "inv" && <InventoryScreen />}
                                {tab === "sup" && <SuppliersScreen />}
                                {tab === "del" && <DeliveryScreen />}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="px-3 pb-3">
                        <div className="flex gap-2 rounded-2xl bg-slate-50 p-1 ring-1 ring-slate-200">
                            <TabButton icon={<Layers className="w-6 h-6"/>} label="Склад" active={tab === "inv"} onClick={() => setTab("inv")} />
                            <TabButton icon={<Factory className="w-6 h-6"/>} label="Поставки" active={tab === "sup"} onClick={() => setTab("sup")} />
                            <TabButton icon={<Truck className="w-6 h-6"/>} label="Доставка" active={tab === "del"} onClick={() => setTab("del")} />
                        </div>
                    </div>
                </div>

                {/* Notes / placeholders */}
                {/*<div className="mt-4 grid grid-cols-3 gap-3 text-[11px] text-slate-500">*/}
                {/*    <div className="rounded-xl border border-dashed border-slate-300 p-3 text-center">Место под скрин API/логотип поставщика</div>*/}
                {/*    <div className="rounded-xl border border-dashed border-slate-300 p-3 text-center">Место под иллюстрацию склада</div>*/}
                {/*    <div className="rounded-xl border border-dashed border-slate-300 p-3 text-center">Место под QR/штрих‑код</div>*/}
                {/*</div>*/}
            </div>
        </div>
    );
}
