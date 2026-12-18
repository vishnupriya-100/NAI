
"use client";

import { useState } from "react";

const initialNotifications = [
  {
    id: 1,
    title: "SSC CGL Examination",
    message: "SSC CGL application deadline is approaching. Complete your application before the last date.",
    date: "2026-12-22",
    type: "Deadline",
    read: false,
  },
  {
    id: 2,
    title: "UPSC Civil Services",
    message: "Start preparing for the upcoming UPSC Civil Services examination.",
    date: "2026-12-25",
    type: "Exam",
    read: false,
  },
  {
    id: 3,
    title: "Mock Test Reminder",
    message: "Take your daily General Knowledge mock test and improve your score.",
    date: "2026-12-28",
    type: "Reminder",
    read: true,
  },
  {
    id: 4,
    title: "Study Material Updated",
    message: "New study materials are available in the General Knowledge section.",
    date: "2026-12-30",
    type: "Update",
    read: false,
  },
];

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Notification Center
          </h1>

          <p className="mt-2 text-slate-600">
            Stay updated with examination announcements and reminders.
          </p>
        </div>

        <button
          onClick={markAllAsRead}
          className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Mark All as Read
        </button>

      </div>

      {/* Notification Summary */}

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-600">Total Notifications</p>
          <h2 className="mt-3 text-3xl font-bold text-blue-600">
            {notifications.length}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-600">Unread Notifications</p>
          <h2 className="mt-3 text-3xl font-bold text-red-600">
            {unreadCount}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <p className="text-slate-600">Read Notifications</p>
          <h2 className="mt-3 text-3xl font-bold text-green-600">
            {notifications.length - unreadCount}
          </h2>
        </div>

      </div>

      {/* Notification List */}

      <div className="mt-8 rounded-xl bg-white p-6 shadow">

        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          Recent Notifications
        </h2>

        {notifications.length === 0 ? (
          <p className="py-10 text-center text-slate-500">
            No notifications available.
          </p>
        ) : (

          <div className="space-y-5">

            {notifications.map((item) => (

              <div
                key={item.id}
                className={`rounded-xl border p-5 ${
                  item.read
                    ? "border-slate-200 bg-white"
                    : "border-blue-200 bg-blue-50"
                }`}
              >

                <div className="flex flex-wrap items-start justify-between gap-4">

                  <div className="flex-1">

                    <div className="flex flex-wrap items-center gap-3">

                      <h3 className="text-lg font-bold text-slate-900">
                        {item.title}
                      </h3>

                      {!item.read && (
                        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                          New
                        </span>
                      )}

                    </div>

                    <p className="mt-3 text-slate-600">
                      {item.message}
                    </p>

                    <p className="mt-3 text-sm text-slate-500">
                      Date: {item.date}
                    </p>

                    <span className="mt-3 inline-block rounded-md bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700">
                      {item.type}
                    </span>

                  </div>

                  <div className="flex gap-2">

                    {!item.read && (
                      <button
                        onClick={() => markAsRead(item.id)}
                        className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white"
                      >
                        Mark Read
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(item.id)}
                      className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}
