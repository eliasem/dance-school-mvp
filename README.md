


# Instructions

> npm install
> npm run migration:run
> npm run cron:create-class-schedule
> npm run dev

Check the class schedule
>http://localhost:3000/classSchedule

Choose a class (by it's `id`) and view its details
>http://localhost:3000/classSchedule/2025-47-1-1

Enrol into the class
>curl -X POST http://localhost:3000/classSchedule/2025-47-1-1/enrol --header "Content-Type: application/json" --data '{"email": "name@example.com"}'

# Notes 
Generated this using the Serverless Framework template.

I went with Sqlite3 for the database. I had issues running it locally and the way I blocked was to copy `node_sqlite3.node` from the sqlite3 `node_modules` into the `build` directory. 

## Entities
I have 4 entities
1. Class
2. ClassSession
3. ClassSchedule
4. Enrolment

Class - Describe the basis of the class; what type it is and what level, if any.

Class Session - Describe where the class fits into the weekly plan; what day and time.

Class Schedule - Creates the Class Session instances but with an actual date

Enrolment - Keeps track of who is enrolled into what class, which lets us derive how many spots have been taken for that class. 

## Cron
The `npm run cron:create-class-schedule` task was created to be idempotent. It creates the next 4 weeks of the class schedule. Ideally you would run this weekly to create more class instances 