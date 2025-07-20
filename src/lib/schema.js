import { pgTable, uuid, varchar, integer, timestamp, text, boolean, jsonb } from 'drizzle-orm/pg-core';

export const students = pgTable('students', {
  id: uuid('id').defaultRandom().primaryKey(),
  clerkId: varchar('clerk_id', { length: 255 }).unique().notNull(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  phone: varchar('phone', { length: 20 }).notNull(),
  dateOfBirth: varchar('date_of_birth', { length: 20 }).notNull(),
  address: text('address').notNull(),
  
  // High School Marks
  mathHS: integer('math_hs').notNull(),
  scienceHS: integer('science_hs').notNull(),
  englishHS: integer('english_hs').notNull(),
  hindiHS: integer('hindi_hs').notNull(),
  socialStudiesHS: integer('social_studies_hs').notNull(),
  
  // 10+2 Marks
  physics: integer('physics').notNull(),
  chemistry: integer('chemistry').notNull(),
  math: integer('math').notNull(),
  totalMarks: integer('total_marks').notNull(),
  percentage: integer('percentage').notNull(),
  
  // Branch Preferences
  firstChoice: varchar('first_choice', { length: 100 }).notNull(),
  secondChoice: varchar('second_choice', { length: 100 }).notNull(),
  
  // Allocation Details
  allocatedBranch: varchar('allocated_branch', { length: 100 }),
  allocationStatus: varchar('allocation_status', { length: 50 }).default('pending'),
  branchAccepted: boolean('branch_accepted').default(false),
  paymentReceiptUrl: varchar('payment_receipt_url', { length: 500 }),
  paymentVerified: boolean('payment_verified').default(false),
  offerLetterGenerated: boolean('offer_letter_generated').default(false),
  
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const admins = pgTable('admins', {
  id: uuid('id').defaultRandom().primaryKey(),
  clerkId: varchar('clerk_id', { length: 255 }).unique().notNull(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});