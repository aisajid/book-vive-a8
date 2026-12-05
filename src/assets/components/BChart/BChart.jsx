
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    LabelList,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

// Bar colors
const colors = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#FF0000",
    "#FF69B4",
    "#000000",
];

// Triangle path
const getPath = (x, y, width, height) => {
    return `M${x},${y + height}
    C${x + width / 3},${y + height}
    ${x + width / 2},${y + height / 3}
    ${x + width / 2},${y}
    C${x + width / 2},${y + height / 3}
    ${x + (2 * width) / 3},${y + height}
    ${x + width},${y + height}
    Z`;
};

// Custom Triangle Bar
const TriangleBar = (props) => {
    const {x, y, width, height, index = 0, } = props;

    // Check valid coordinates
    if (x == null || y == null || width == null || height == null) {
        return null;
    }

    const color = colors[index % colors.length];

    return (
        <path
            d={getPath(x, y, width, height)}
            fill={color}
            stroke={color}
            strokeWidth={0}
        />
    );
};

// Custom Label
const CustomLabel = (props) => {
    const { x, y, width, value, index = 0, } = props;

    if (x == null || y == null || width == null) {
        return null;
    }

    const color = colors[index % colors.length];

    return (
        <text
            x={x + width / 2}
            y={y - 10}
            fill={color}
            textAnchor="middle"
            fontSize={12}
            fontWeight="bold"
        >
            {value}
        </text>
    );
};

// Main Chart
const BChart = ({ data = [] }) => {

    return (
        <div className="max-w-7xl  mx-auto">
            <div className="pr-12" style={{ width: "100%", height: 400 }}>

            <ResponsiveContainer width="100%" height="100%">

                <BarChart
                    data={data}
                    margin={{
                        top: 30,
                        right: 10,
                        left: 10,
                        bottom: 5,
                    }}
                >

                    <CartesianGrid strokeDasharray="3 3" />

                    <Tooltip cursor={{ fillOpacity: 0.2 }} />

                    <XAxis
                        dataKey="bookName"
                        tick={{ fontSize: 11 }}
                        interval={0}
                    />

                    <YAxis />

                    <Bar
                        dataKey="totalPages"
                        shape={<TriangleBar />}
                        activeBar
                    >

                        <LabelList
                            content={<CustomLabel />}
                        />

                    </Bar>

                </BarChart>

            </ResponsiveContainer>

        </div>
        </div>
    );
};

export default BChart;
