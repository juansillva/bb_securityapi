-- CreateEnum
CREATE TYPE "TipoAnalise" AS ENUM ('TEXTO', 'IMAGEM');

-- CreateEnum
CREATE TYPE "NivelRisco" AS ENUM ('BAIXO', 'MEDIO', 'ALTO');

-- CreateTable
CREATE TABLE "Usuario" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha_hash" TEXT NOT NULL,
    "consentimento_dados" BOOLEAN NOT NULL DEFAULT false,
    "data_criacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ultimo_acesso" TIMESTAMP(3),

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Analise" (
    "id" SERIAL NOT NULL,
    "usuario_id" INTEGER NOT NULL,
    "tipo" "TipoAnalise" NOT NULL,
    "descricao" TEXT,
    "imagem_url" TEXT,
    "data_analise" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Analise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ResultadoAnalise" (
    "id" SERIAL NOT NULL,
    "analise_id" INTEGER NOT NULL,
    "nivel_risco" "NivelRisco" NOT NULL,
    "score_risco" DOUBLE PRECISION NOT NULL,
    "explicacao" TEXT,
    "data_resultado" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ResultadoAnalise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MotivoRisco" (
    "id" SERIAL NOT NULL,
    "descricao" TEXT NOT NULL,

    CONSTRAINT "MotivoRisco_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Resultado_Motivos" (
    "resultado_id" INTEGER NOT NULL,
    "motivo_id" INTEGER NOT NULL,

    CONSTRAINT "Resultado_Motivos_pkey" PRIMARY KEY ("resultado_id","motivo_id")
);

-- CreateTable
CREATE TABLE "GolpeBase" (
    "id" SERIAL NOT NULL,
    "descricao" TEXT NOT NULL,
    "tipo_golpe" TEXT NOT NULL,
    "padrao_texto" TEXT,
    "nivel_risco_padrao" "NivelRisco" NOT NULL,
    "data_criacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GolpeBase_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Analise_Golpes" (
    "analise_id" INTEGER NOT NULL,
    "golpe_id" INTEGER NOT NULL,
    "confianca_match" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Analise_Golpes_pkey" PRIMARY KEY ("analise_id","golpe_id")
);

-- CreateTable
CREATE TABLE "OCR_Texto" (
    "id" SERIAL NOT NULL,
    "analise_id" INTEGER NOT NULL,
    "texto_extraido" TEXT NOT NULL,

    CONSTRAINT "OCR_Texto_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ResultadoAnalise_analise_id_key" ON "ResultadoAnalise"("analise_id");

-- CreateIndex
CREATE UNIQUE INDEX "OCR_Texto_analise_id_key" ON "OCR_Texto"("analise_id");

-- AddForeignKey
ALTER TABLE "Analise" ADD CONSTRAINT "Analise_usuario_id_fkey" FOREIGN KEY ("usuario_id") REFERENCES "Usuario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ResultadoAnalise" ADD CONSTRAINT "ResultadoAnalise_analise_id_fkey" FOREIGN KEY ("analise_id") REFERENCES "Analise"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Resultado_Motivos" ADD CONSTRAINT "Resultado_Motivos_resultado_id_fkey" FOREIGN KEY ("resultado_id") REFERENCES "ResultadoAnalise"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Resultado_Motivos" ADD CONSTRAINT "Resultado_Motivos_motivo_id_fkey" FOREIGN KEY ("motivo_id") REFERENCES "MotivoRisco"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Analise_Golpes" ADD CONSTRAINT "Analise_Golpes_analise_id_fkey" FOREIGN KEY ("analise_id") REFERENCES "Analise"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Analise_Golpes" ADD CONSTRAINT "Analise_Golpes_golpe_id_fkey" FOREIGN KEY ("golpe_id") REFERENCES "GolpeBase"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OCR_Texto" ADD CONSTRAINT "OCR_Texto_analise_id_fkey" FOREIGN KEY ("analise_id") REFERENCES "Analise"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
