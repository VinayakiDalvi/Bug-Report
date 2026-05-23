-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'TESTER', 'DEVELOPER');

-- AlterTable
ALTER TABLE "Bug" ADD COLUMN     "status" "BugStatus" NOT NULL DEFAULT 'REPORTED';

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'TESTER';
