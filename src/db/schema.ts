
import { pgTable, uuid, varchar, boolean, text, timestamp} from "drizzle-orm/pg-core"



export const userTable = pgTable('users', {
   id: uuid('id').primaryKey().defaultRandom(),
   fullName: varchar('full_name', {length: 45}).notNull(),
   lastName: varchar('last_name', {length: 45}).notNull(),
   email: varchar('email', {length: 322}).notNull().unique(),
   emailVerified: boolean('email_verified').default(false).notNull(),
   password: varchar('password', {length: 66}),
   salt: text('salt'),
   createdAt:timestamp('created_at').defaultNow().notNull(),
   updatedAt:timestamp('updated_at').defaultNow().$onUpdate(() => new Date())

}) 