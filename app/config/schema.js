import { integer, pgTable, varchar, boolean, json, timestamp } from "drizzle-orm/pg-core";


export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  subscriptionId:varchar(),
});

export const coursesTable = pgTable("courses", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  cid: varchar().notNull().unique(),
  name: varchar().notNull(),
  description: varchar(),
  modules: integer().notNull(),
  includeVideo: boolean().default(false),
  level: varchar().notNull(),
  category: varchar(),
  courseJson: json(),
  BannerImage:varchar().default(''),
  courseContent:json().default({}), 
  userEmail: varchar("userEmail").references(() => usersTable.email).notNull(),
});
export const quizResultsTable = pgTable("quizResults", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userEmail: varchar("userEmail").references(() => usersTable.email).notNull(),
  courseId: varchar("courseId").references(() => coursesTable.cid).notNull(),
  accuracy: integer("accuracy").notNull(),
  correctCount: integer("correctCount").notNull(),
  totalQuestions: integer("totalQuestions").notNull(),
  timeTaken: integer("timeTaken").notNull(),
  results: json("results").notNull(), // store questions + answers + explanations
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const adminTable = pgTable("admin", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  password: varchar({ length: 255 }).notNull(), // store hashed password
});

export const enrollCourseTable=pgTable('enrollCourse',{
   id: integer().primaryKey().generatedAlwaysAsIdentity(),
   cid:varchar('cid').references(() => coursesTable.cid),
   userEmail:varchar('userEmail').references(()=>usersTable.email).notNull(),
   completedChapters: json()

}
);

