import { Calendar } from "lucide-react";
import "./DateFilter.css";

interface DateFilterProps {
  onFilterChange: (startDate: string, endDate: string) => void;
  currentRange: string;
}

const ranges = [
  { label: "Today", value: "today" },
  { label: "Last 7 Days", value: "7d" },
  { label: "Last 30 Days", value: "30d" },
  { label: "Last 90 Days", value: "90d" },
  { label: "All Time", value: "all" },
];

export default function DateFilter({
  onFilterChange,
  currentRange,
}: DateFilterProps) {
  const handleRangeSelect = (value: string) => {
    const end = new Date();
    let start = new Date();

    switch (value) {
      case "today":
        start.setHours(0, 0, 0, 0);
        break;
      case "7d":
        start.setDate(end.getDate() - 7);
        break;
      case "30d":
        start.setDate(end.getDate() - 30);
        break;
      case "90d":
        start.setDate(end.getDate() - 90);
        break;
      case "all":
        // For Ecom data, maybe start from a fixed early date or just empty strings
        onFilterChange("", "");
        return;
      default:
        break;
    }

    onFilterChange(
      start.toISOString().split("T")[0],
      end.toISOString().split("T")[0],
    );
  };

  return (
    <div className="date-filter">
      <div className="date-filter__header">
        <Calendar size={18} />
        <span
          style={{
            paddingLeft: "5px",
          }}
        >
          Date Range
        </span>
      </div>
      <div className="date-filter__options">
        {ranges.map((range) => (
          <button
            key={range.value}
            className={`date-filter__btn ${currentRange === range.value ? "date-filter__btn--active" : ""}`}
            onClick={() => handleRangeSelect(range.value)}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}
