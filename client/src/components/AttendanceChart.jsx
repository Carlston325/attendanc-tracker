"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export default function AttendanceChart({ data }) {
  const chartData = {
    labels: data.map((item) => item.period),
    datasets: [
      {
        label: "Present",
        data: data.map((item) => item.present),
        backgroundColor: "#047857",
        minBarThickness: 20,
        maxBarThickness: 50,
      },
      {
        label: "Absent",
        data: data.map((item) => item.absent),
        backgroundColor: "#ef4444",
        minBarThickness: 20,
        maxBarThickness: 50,
      },
      {
        label: "Late",
        data: data.map((item) => item.late),
        backgroundColor: "#d97706",
        minBarThickness: 20,
        maxBarThickness: 50,
      },
    ],
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
        beginAtZero: true,
      },
    },
    plugins: {
      title: {
        display: true,
        text: "Attendance Overview",
        color: "#059669",
        font: {
          size: 28,
          weight: "bold",
        },
      },
      legend: { position: "top" },
    },
  };

  return (
    <div className="h-80">
      <Bar data={chartData} options={options} />
    </div>
  );
}
