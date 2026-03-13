"use client";

import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";
import type { PopularCourse } from "@/schemas/report.schema";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function EnrollmentBarChart({ courses }: { courses: PopularCourse[] }) {
  const options: ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      background: "transparent",
      fontFamily: "inherit",
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        horizontal: false,
        columnWidth: "55%",
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: courses.map((c) => c.code),
      labels: {
        style: { colors: "#71717a", fontSize: "12px" },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: { colors: "#71717a", fontSize: "12px" },
        formatter: (val) => String(Math.round(val)),
      },
    },
    grid: {
      borderColor: "#3f3f46",
      strokeDashArray: 4,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        type: "vertical",
        gradientToColors: ["#6366f1"],
        stops: [0, 100],
      },
    },
    colors: ["#818cf8"],
    tooltip: {
      theme: "dark",
      y: { formatter: (val) => `${val} enrollments` },
    },
  };

  const series = [
    {
      name: "Enrollments",
      data: courses.map((c) => c.enrollmentCount),
    },
  ];

  if (courses.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-zinc-500 dark:text-zinc-400">
        No course enrollment data available.
      </div>
    );
  }

  return (
    <ReactApexChart
      type="bar"
      options={options}
      series={series}
      height={260}
    />
  );
}
