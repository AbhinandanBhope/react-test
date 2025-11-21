import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import "./ExpenseDate.css";

function ExpenseChart(props) {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);
  console.log("props", props);
  let expense = props.filteredExpenses;
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  let amount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

  let exp = expense.map((ele) => {
    const d = new Date(ele.date);
    const currentMonthName = d.getMonth();
   // console.log("fff", currentMonthName + 1);
    amount[currentMonthName + 1] =
      amount[currentMonthName + 1] + Number(ele.price);

    return ele;
  });


  useEffect(() => {
    const ctx = chartRef.current;

    // Destroy previous chart instance to prevent duplicates
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    console.log("amount", amount);
    chartInstanceRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: monthNames,
        datasets: [
          {
            label: "Total amount in month",
            data: amount,
            backgroundColor: "rgba(75, 192, 192, 0.5)",
            borderColor: "rgba(75, 192, 192, 1)",
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
          },
        },
      },
    });
  }, [props.filteredExpenses]); // rerun if expenses change

  return (
    <div className="chart-container">
      <canvas ref={chartRef}></canvas>
    </div>
  );
}

export default ExpenseChart;
