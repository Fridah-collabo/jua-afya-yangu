-- CreateEnum
CREATE TYPE "DiseaseCategory" AS ENUM ('COMMUNICABLE', 'NCD', 'CHILD_UNDER5', 'OTHER');

-- CreateEnum
CREATE TYPE "AgeGroup" AS ENUM ('INFANT', 'CHILD', 'TEEN', 'ADULT', 'ELDERLY');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('ALL', 'MALE', 'FEMALE');

-- CreateEnum
CREATE TYPE "Severity" AS ENUM ('MILD', 'MODERATE', 'SEVERE');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Disease" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nameSw" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "category" "DiseaseCategory" NOT NULL,
    "descriptionSw" TEXT NOT NULL,
    "symptomsSw" TEXT[],
    "causesSw" TEXT[],
    "preventionSw" TEXT[],
    "treatmentSw" TEXT NOT NULL,
    "redFlagsSw" TEXT[],
    "ageGroups" "AgeGroup"[],
    "gender" "Gender" NOT NULL DEFAULT 'ALL',
    "severity" "Severity" NOT NULL DEFAULT 'MODERATE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Disease_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HospitalCache" (
    "id" TEXT NOT NULL,
    "cacheKey" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HospitalCache_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HospitalDetailCache" (
    "placeId" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HospitalDetailCache_pkey" PRIMARY KEY ("placeId")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Disease_slug_key" ON "Disease"("slug");

-- CreateIndex
CREATE INDEX "Disease_category_idx" ON "Disease"("category");

-- CreateIndex
CREATE UNIQUE INDEX "HospitalCache_cacheKey_key" ON "HospitalCache"("cacheKey");

-- CreateIndex
CREATE INDEX "HospitalCache_expiresAt_idx" ON "HospitalCache"("expiresAt");

-- CreateIndex
CREATE INDEX "HospitalDetailCache_expiresAt_idx" ON "HospitalDetailCache"("expiresAt");
