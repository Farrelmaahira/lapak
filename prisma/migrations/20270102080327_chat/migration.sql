-- CreateTable
CREATE TABLE "chat" (
    "id" VARCHAR(64) NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "chat_pkey" PRIMARY KEY ("userId","id")
);

-- CreateTable
CREATE TABLE "chat_turn" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "chatId" VARCHAR(64) NOT NULL,
    "question" TEXT NOT NULL,
    "attachment" TEXT,
    "answer" TEXT NOT NULL,
    "parts" JSONB NOT NULL,
    "isVerified" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_turn_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "chat_userId_updatedAt_idx" ON "chat"("userId", "updatedAt");

-- CreateIndex
CREATE INDEX "chat_turn_userId_chatId_id_idx" ON "chat_turn"("userId", "chatId", "id");

-- AddForeignKey
ALTER TABLE "chat" ADD CONSTRAINT "chat_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_turn" ADD CONSTRAINT "chat_turn_userId_chatId_fkey" FOREIGN KEY ("userId", "chatId") REFERENCES "chat"("userId", "id") ON DELETE CASCADE ON UPDATE CASCADE;
