import { PieChart, Pie, Cell } from "recharts";

const ScoreChart = ({ score }: { score: number }) => {
  const data = [
    { name: "Score", value: score },
    { name: "Remaining", value: 100 - score },
  ];

  const COLORS = ["#0d6efd", "#e9ecef"];

  return (
    <PieChart width={200} height={200}>
      <Pie
        data={data}
        innerRadius={60}
        outerRadius={80}
        startAngle={90}
        endAngle={-270}
        dataKey="value"
      >
        {data.map((entry, index) => (
          <Cell key={index} fill={COLORS[index]} />
        ))}
      </Pie>

      <text
        x={100}
        y={100}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="20"
        fontWeight="bold"
      >
        {score}
      </text>
    </PieChart>
  );
};

export default ScoreChart;