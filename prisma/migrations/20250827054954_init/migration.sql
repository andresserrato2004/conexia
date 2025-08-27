-- CreateTable
CREATE TABLE "public"."students" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "school" TEXT NOT NULL,

    CONSTRAINT "students_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."schools" (
    "name" TEXT NOT NULL,
    "has_been_selected" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "schools_pkey" PRIMARY KEY ("name")
);
