import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const ChartComponent = ({ history }) => {
  if (!history || !history.c) return null;

  const labels = history.t.map((ts) => new Date(ts * 1000).toLocaleDateString());

  const data = {
    labels,
    datasets: [
      {
        label: "Close",
        data: history.c,
        borderColor: "#0f766e",
        backgroundColor: "rgba(15, 118, 110, 0.2)",
        tension: 0.3
      }
    ]
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-4 rounded border">
      <Line data={data} />
    </div>
  );
};

export default ChartComponent;
