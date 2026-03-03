### Requirements
Before running the project, make sure you have:
* Node.js v22 or higher
* pnpm
* PostgreSQL (running locally)

### Clone the repository
Create a .env file in the root directory and add your local PostgreSQL connection string:
```
git clone https://github.com/Arking-xx/Jlabs-server.git
cd Jlabs-server 
pnpm install
```

### Tech Stack
1. Node.js (v22+)
2. Express
3. TypeScript
4. Prisma ORM
5. PostgreSQL
6. pnpm (package manager)


### Environment Variables
Create a .env file in the root directory and add your local PostgreSQL connection string:
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/your_database_name?schema=public"
```
### Database Setup (Prisma)
Run migrations:
```
pnpm prisma migrate dev
```
### Generate Prisma client:
```
pnpm prisma generate
```
### for seeding
```
pnpm ts-node prisma/seed.ts
```

### Adjust the cors depending on your API OR LOCALHOST

### Running the Server
For development:
```
pnpm run dev
```
