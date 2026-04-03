import { PieChart, Pie, Cell, Tooltip } from "recharts";

const Chart = ({ data }) => {

  // Step 1: Create category-wise expense object
  const categoryData = {};

  data.forEach((t) => {
    if (t.type === "expense") {
      categoryData[t.category] =
        (categoryData[t.category] || 0) + t.amount;
    }
  });

  // Step 2: Convert object → array for chart
  const chartData = Object.keys(categoryData).map((key) => ({
    name: key,
    value: categoryData[key],
  }));

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Spending Breakdown</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
        >
          {chartData.map((entry, index) => (
            <Cell key={index} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
};

export default Chart;