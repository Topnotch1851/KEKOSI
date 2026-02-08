"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Calendar } from "lucide-react";

interface CustomDatePickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  minDate?: string;
}

export function CustomDatePicker({
  value,
  onChange,
  placeholder = "Select a date",
  className = "",
  disabled = false,
  minDate,
}: CustomDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatSelectedDate = (dateString: string) => {
    if (!dateString) return placeholder;
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  const handleDateSelect = (day: number) => {
    const date = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
    const dateString = date.toISOString().split('T')[0];
    onChange(dateString);
    setIsOpen(false);
  };

  const handlePrevMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1));
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(selectedMonth);
    const firstDay = getFirstDayOfMonth(selectedMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10 w-10" />);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), day);
      const dateString = date.toISOString().split('T')[0];
      const isSelected = dateString === value;
      const isDisabled = minDate && dateString < minDate;
      const isToday = dateString === new Date().toISOString().split('T')[0];

      days.push(
        <button
          key={day}
          type="button"
          onClick={() => !isDisabled && handleDateSelect(day)}
          disabled={isDisabled || false}
          className={`
            h-10 w-10 rounded-full text-sm font-medium transition-colors
            focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
            ${isSelected 
              ? "bg-primary text-primary-foreground" 
              : isDisabled
              ? "text-muted-foreground cursor-not-allowed"
              : isToday
              ? "bg-muted text-foreground hover:bg-muted/80"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }
          `}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  const monthYear = selectedMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full rounded-md border border-foreground/10 bg-background 
          px-3 py-2 text-sm text-left
          focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary
          disabled:opacity-50 disabled:cursor-not-allowed
          flex items-center justify-between
          transition-colors touch-manipulation
          ${isOpen ? "border-primary" : ""}
        `}
      >
        <span className={value ? "text-foreground" : "text-muted-foreground"}>
          {formatSelectedDate(value)}
        </span>
        <Calendar className="h-4 w-4 text-muted-foreground" />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-background border border-foreground/10 rounded-md shadow-lg overflow-hidden">
          <div className="p-4">
            {/* Month/Year header */}
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-1 rounded-md hover:bg-muted transition-colors touch-manipulation"
              >
                <ChevronDown className="h-4 w-4 rotate-90" />
              </button>
              <div className="text-sm font-medium">{monthYear}</div>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1 rounded-md hover:bg-muted transition-colors touch-manipulation"
              >
                <ChevronDown className="h-4 w-4 -rotate-90" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                <div key={index} className="h-8 w-8 flex items-center justify-center text-xs font-medium text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-1">
              {renderCalendarDays()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
