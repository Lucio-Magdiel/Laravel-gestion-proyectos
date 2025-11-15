import * as React from "react";
import { cn } from "@/lib/utils";

export interface CalendarProps extends React.HTMLAttributes<HTMLDivElement> {
  month: Date;
  onMonthChange?: (date: Date) => void;
  selected?: Date | Date[] | null;
  onDateSelect?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
}

const Calendar: React.FC<CalendarProps> = ({
  className,
  month,
  onMonthChange,
  selected,
  onDateSelect,
  minDate,
  maxDate,
  ...props
}) => {
  // Get days in month
  const daysInMonth = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0
  ).getDate();

  // Get first day of month (0 = Sunday, 1 = Monday, etc.)
  const firstDayOfMonth = new Date(
    month.getFullYear(),
    month.getMonth(),
    1
  ).getDay();

  // Days of the week
  const weekDays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  // Generate calendar days
  const calendarDays = [];
  const totalCells = Math.ceil((daysInMonth + firstDayOfMonth) / 7) * 7;

  for (let i = 0; i < totalCells; i++) {
    const dayNumber = i - firstDayOfMonth + 1;
    const isCurrentMonth = dayNumber > 0 && dayNumber <= daysInMonth;
    
    const date = isCurrentMonth
      ? new Date(month.getFullYear(), month.getMonth(), dayNumber)
      : null;
      
    const isSelected = selected instanceof Date && date instanceof Date
      ? selected.toDateString() === date.toDateString()
      : Array.isArray(selected) && date instanceof Date
      ? selected.some(d => d.toDateString() === date.toDateString())
      : false;

    const isDisabled = date 
      ? (minDate && date < minDate) || (maxDate && date > maxDate)
      : true;

    calendarDays.push({
      date,
      dayNumber,
      isCurrentMonth,
      isSelected,
      isDisabled
    });
  }

  // Handle month navigation
  const prevMonth = () => {
    if (onMonthChange) {
      const newMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1);
      onMonthChange(newMonth);
    }
  };

  const nextMonth = () => {
    if (onMonthChange) {
      const newMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1);
      onMonthChange(newMonth);
    }
  };

  // Handle date selection
  const handleDateClick = (date: Date | null) => {
    if (date && onDateSelect && !isDateDisabled(date)) {
      onDateSelect(date);
    }
  };

  // Check if a date is disabled
  const isDateDisabled = (date: Date): boolean => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  // Format month name
  const monthName = month.toLocaleString('es-ES', { month: 'long' });
  const year = month.getFullYear();

  return (
    <div className={cn("w-full max-w-sm", className)} {...props}>
      <div className="space-y-4">
        {/* Calendar header */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 capitalize">
            {monthName} {year}
          </h2>
          <div className="space-x-1">
            <button
              onClick={prevMonth}
              className="p-2 rounded-md hover:bg-gray-100 focus:outline-none"
              aria-label="Mes anterior"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16" 
                viewBox="0 0 24 24" 
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={nextMonth}
              className="p-2 rounded-md hover:bg-gray-100 focus:outline-none"
              aria-label="Mes siguiente"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16" 
                viewBox="0 0 24 24" 
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 mb-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-sm font-medium text-gray-500"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, index) => (
            <button
              key={index}
              onClick={() => handleDateClick(day.date)}
              disabled={day.isDisabled}
              className={cn(
                "h-10 w-full rounded-md text-center text-sm focus:outline-none",
                day.isCurrentMonth ? "text-gray-900" : "text-gray-400",
                day.isSelected && "bg-blue-600 text-white hover:bg-blue-700",
                !day.isSelected && day.isCurrentMonth && "hover:bg-gray-100",
                day.isDisabled && "opacity-50 cursor-not-allowed"
              )}
            >
              {day.isCurrentMonth ? day.dayNumber : ""}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

Calendar.displayName = "Calendar";

export { Calendar };