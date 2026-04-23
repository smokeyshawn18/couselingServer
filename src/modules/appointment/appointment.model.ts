import {
  pgTable,
  uuid,
  text,
  timestamp,
  pgEnum,
  boolean,
} from "drizzle-orm/pg-core";
//
// 🔹 Appointment status enum
//
export const appointmentStatus = pgEnum("appointment_status", [
  "pending",
  "confirmed",
  "cancelled",
]);

//
// 🔹 Appointments
//
export const appointments = pgTable("appointments", {
  id: uuid("id").defaultRandom().primaryKey(),

  userId: uuid("user_id").notNull(), // from Neon Auth

  dateTime: timestamp("date_time").notNull(),

  status: appointmentStatus("status").default("pending"),

  message: text("message"),

  createdAt: timestamp("created_at").defaultNow(),
});

//
// 🔹 Time slots (recommended)
//
export const timeSlots = pgTable("time_slots", {
  id: uuid("id").defaultRandom().primaryKey(),

  dateTime: timestamp("date_time").notNull(),

  isBooked: boolean("is_booked").default(false),
});
