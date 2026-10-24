-- Renomeia o papel padrão de MEMBER para USER (usuários existentes são mantidos)
ALTER TYPE "Role" RENAME VALUE 'MEMBER' TO 'USER';
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'USER';
