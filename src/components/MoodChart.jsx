import { PieChart, Pie, Cell, Tooltip } from "recharts";

const emotionColors = {
  joy: "#FFE5EC",
  sadness: "#D8E2DC",
  anger: "#FFB4A2",
  fear: "#E0BBE4",
  anxiety: "#CDB4DB",
  neutral: "#EAEAEA",
};

export default function MoodChart({ history }) {
  const dataMap = {};

  history.forEach((item) => {
    dataMap[item.emotion] = (dataMap[item.emotion] || 0) + 1;
  });

  const data = Object.keys(dataMap).map((key) => ({
    name: key,
    value: dataMap[key],
  }));

  return (
    <div className="mt-6 text-center">
      <h3 className="font-semibold text-purple-700 mb-3">
        Mood Analytics
      </h3>

      <PieChart width={260} height={260}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={emotionColors[entry.name] || "#ccc"}
            />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
