import React from "react";

type Metric = {
    label: string;
    value: number;
    icon: JSX.Element;
};

type Todo = {
    label: string;
    completed: boolean;
};

type Hire = {
    name: string;
    position: string;
    avatar: string; // URL или локальный путь
};

const metrics: Metric[] = [
    {
        label: "Заявок получено",
        value: 126,
        icon: (
            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded flex items-center justify-center">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </div>
        ),
    },
    {
        label: "Интервью запланировано",
        value: 24,
        icon: (
            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded flex items-center justify-center">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10m-10 4h10M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z"
                    />
                </svg>
            </div>
        ),
    },
    {
        label: "Новые сотрудники в этом месяце",
        value: 8,
        icon: (
            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded flex items-center justify-center">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5.121 17.804A9 9 0 1118.88 6.196M12 12v.01"
                    />
                </svg>
            </div>
        ),
    },
];

const todos: Todo[] = [
    { label: "Просмотр заявок", completed: false },
    { label: "Провести интервью", completed: false },
];

const hires: Hire[] = [
    {
        name: "Александра Соколова",
        position: "Специалист по продажам",
        avatar:
            "https://images.unsplash.com/photo-1607746882042-944635dfe10e?&w=64&h=64&fit=crop",
    },
];

export default function MiniAppReferences() {
    return (
        <div className="p-4 bg-gray-50 min-h-screen font-sans">
            {/* Stylish Header */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl shadow-2xl p-8 mb-6 flex flex-col items-center justify-center relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full translate-x-16 translate-y-16"></div>

                {/* Header content */}
                <div className="flex flex-col items-center z-10">
                    <div className="flex items-center gap-3 mb-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-10 h-10"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5.121 17.804A9 9 0 1118.88 6.196M12 12v.01"
                            />
                        </svg>
                        <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
                            HR Manager
                        </h1>
                    </div>
                    <p className="text-md md:text-lg text-blue-100 text-center mb-4 drop-shadow-sm">
                        Добро пожаловать в ваш ЛК
                    </p>

                    {/* Action button */}
                    <button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105">
                        Добавить сотрудника
                    </button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="bg-white rounded-lg shadow p-4 mb-4">
                <h2 className="text-lg font-semibold mb-2">Основные метрики</h2>
                <div className="flex flex-col gap-3">
                    {metrics.map((m, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {m.icon}
                                <span className="text-gray-800">{m.label}</span>
                            </div>
                            <span className="font-semibold text-gray-900">{m.value}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* To-Do List */}
            <div className="bg-white rounded-lg shadow p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold">Список задач</h2>
                    <a href="#" className="text-blue-500 text-sm">
                        Подробнее
                    </a>
                </div>
                <div className="flex flex-col gap-2">
                    {todos.map((t, idx) => (
                        <label key={idx} className="flex items-center gap-2 text-gray-800">
                            <input type="checkbox" checked={t.completed} className="accent-blue-500" />
                            {t.label}
                        </label>
                    ))}
                </div>
            </div>

            {/* Recent Hires */}
            <div className="bg-white rounded-lg shadow p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-lg font-semibold">Недавние вакансии</h2>
                    <a href="#" className="text-blue-500 text-sm">
                        Подробнее
                    </a>
                </div>
                <div className="flex flex-col gap-2">
                    {hires.map((h, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                            <img src={h.avatar} className="w-10 h-10 rounded-full" alt={h.name} />
                            <div>
                                <div className="font-medium text-gray-900">{h.name}</div>
                                <div className="text-gray-500 text-sm">{h.position}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Staff Notices */}
            <div className="bg-white rounded-lg shadow p-4 mb-4">
                <h2 className="text-lg font-semibold mb-2">Уведомления для персонала</h2>
                <p className="text-gray-700 text-sm">Нет новых уведомлений</p>
            </div>
        </div>
    );
}

