"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { Button } from "@/components/ui/Button";

// Simulated booked dates
const bookedDates = [
  new Date(2024, 11, 25),
  new Date(2024, 11, 31),
  new Date(2025, 0, 1),
  new Date(2025, 1, 14),
];

export function AvailabilityCalendar() {
  const [selected, setSelected] = useState<Date>();

  const isBooked = (date: Date) => {
    return bookedDates.some(
      (bookedDate) =>
        date.getDate() === bookedDate.getDate() &&
        date.getMonth() === bookedDate.getMonth() &&
        date.getFullYear() === bookedDate.getFullYear()
    );
  };

  return (
    <div className="bg-brand-white p-6 shadow-sm border border-brand-beige">
      <div className="mb-6">
        <h3 className="text-xl font-serif text-brand-black mb-2">Check Availability</h3>
        <p className="text-sm text-brand-text-muted">Select a date to see if we're available for your magic moment.</p>
      </div>

      <div className="flex justify-center mb-6 calendar-container">
        <style>{`
          .rdp {
            --rdp-cell-size: 40px;
            --rdp-accent-color: #c9a84c;
            --rdp-background-color: #f5e9c8;
            margin: 0;
          }
          .rdp-day_selected {
            background-color: var(--rdp-accent-color) !important;
            color: white !important;
          }
          .rdp-day_today {
            color: #c9a84c;
            font-weight: bold;
          }
        `}</style>
        <DayPicker
          mode="single"
          selected={selected}
          onSelect={setSelected}
          modifiers={{ booked: bookedDates }}
          modifiersStyles={{
            booked: { color: "#888880", textDecoration: "line-through", opacity: 0.5 }
          }}
          footer={
            selected ? (
              <p className="mt-4 text-sm font-medium text-brand-gold">
                You selected {format(selected, "PPP")}.
              </p>
            ) : (
              <p className="mt-4 text-sm text-brand-text-muted">Please pick a day.</p>
            )
          }
        />
      </div>

      <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-brand-text-muted mb-6">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-brand-gold" />
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-gray-300" />
          <span className="line-through">Booked</span>
        </div>
      </div>

      {selected && !isBooked(selected) && (
        <Button
          className="w-full"
          size="sm"
          onClick={() => {
            const contactFormInput = document.getElementById('event-date');
            if (contactFormInput) {
              (contactFormInput as HTMLInputElement).value = format(selected, "yyyy-MM-dd");
              document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          Request this Date
        </Button>
      )}

      {selected && isBooked(selected) && (
        <p className="text-center text-sm text-red-500 font-medium">
          Sorry, we're already booked for this date!
        </p>
      )}
    </div>
  );
}
