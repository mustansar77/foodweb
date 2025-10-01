"use client";
import React, { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard";

export default function Home() {
  const [fetchData, setFetchData] = useState(null);
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const dashboard = "http://localhost:5000/api/dashboard/";

  useEffect(() => {
    if (!token) return;

    fetch(dashboard, {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.summary) {
          setFetchData(data);
        } else {
          console.error("API response missing summary:", data);
        }
      })
      .catch((err) => console.error("Failed to fetch dashboard data:", err));
  }, [token]);

  const summary = fetchData?.summary;

  const cardData = summary
    ? [
      { title: 'Menu', value: summary.totalMenuItems },
      { title: 'Floors', value: summary.totalFloors },
      { title: 'Employee', value: summary.totalEmployees },
      { title: 'Sales', value: `$${summary.totalSales?.toFixed(2) || 0}` },
    ]
    : [
      { title: 'Menu', value: '...' },
      { title: 'Floors', value: '...' },
      { title: 'Employee', value: '...' },
      { title: 'Sales', value: '...' },
    ];

  return (
    <div className='flex flex-col w-[100%] gap-5 h-[100%]'>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="bg-backgroundColor h-[100px] text-white rounded-2xl shadow-md p-6 flex flex-col items-start justify-between"
          >
            <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
            <p className="text-2xl font-bold text-white">{card.value}</p>
          </div>
        ))}
      </div>

      <Dashboard />
    </div>
  );
}
