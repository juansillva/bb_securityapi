import { Request, Response } from "express";
import prisma from "../prisma";
import OCR_Texto from "../entities/OCR_Texto";
import { extrairTextoDeImagem } from "../services/ocr.service";

export async function processarOCR(req: Request, res: Response) {
  try {
    const { analise_id, imagem_url } = req.body;

    if (!analise_id || !imagem_url) {
      return res.status(400).json({
        success: false,
        message: "analise_id e imagem_url são obrigatórios",
      });
    }

    // Verificar se a análise existe
    const analise = await prisma.analise.findUnique({
      where: {
        id: Number(analise_id),
      },
    });

    if (!analise) {
      return res.status(404).json({
        success: false,
        message: "Análise não encontrada",
      });
    }

    // Verificar se OCR já foi processado para esta análise
    const ocrExistente = await prisma.oCR_Texto.findUnique({
      where: {
        analise_id: Number(analise_id),
      },
    });

    if (ocrExistente) {
      return res.status(400).json({
        success: false,
        message: "OCR já foi processado para esta análise",
      });
    }

    // Extrair texto da imagem
    const textoExtraido = await extrairTextoDeImagem(imagem_url);

    // Salvar OCR no banco
    const novoOCR = await prisma.oCR_Texto.create({
      data: {
        analise_id: Number(analise_id),
        texto_extraido: textoExtraido,
      },
    });

    const ocr = new OCR_Texto(
      novoOCR.id,
      novoOCR.analise_id,
      novoOCR.texto_extraido
    );

    return res.status(201).json({
      success: true,
      message: "OCR processado com sucesso",
      data: {
        id: ocr.getId,
        analise_id: ocr.getAnaliseId,
        texto_extraido: ocr.getTextoExtraido,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro ao processar OCR",
    });
  }
}

export async function listarOCRs(req: Request, res: Response) {
  try {
    const ocrs = await prisma.oCR_Texto.findMany({
      include: {
        analise: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "OCRs listados com sucesso",
      data: ocrs,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function obterOCR(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID do OCR é obrigatório",
      });
    }

    const ocr = await prisma.oCR_Texto.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        analise: true,
      },
    });

    if (!ocr) {
      return res.status(404).json({
        success: false,
        message: "OCR não encontrado",
      });
    }

    return res.status(200).json({
      success: true,
      message: "OCR obtido com sucesso",
      data: ocr,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function obterOCRPorAnalise(req: Request, res: Response) {
  try {
    const { analise_id } = req.params;

    if (!analise_id) {
      return res.status(400).json({
        success: false,
        message: "ID da análise é obrigatório",
      });
    }

    const ocr = await prisma.oCR_Texto.findUnique({
      where: {
        analise_id: Number(analise_id),
      },
      include: {
        analise: true,
      },
    });

    if (!ocr) {
      return res.status(404).json({
        success: false,
        message: "OCR não encontrado para esta análise",
      });
    }

    return res.status(200).json({
      success: true,
      message: "OCR obtido com sucesso",
      data: ocr,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function deletarOCR(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID do OCR é obrigatório",
      });
    }

    const ocrExistente = await prisma.oCR_Texto.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!ocrExistente) {
      return res.status(404).json({
        success: false,
        message: "OCR não encontrado",
      });
    }

    await prisma.oCR_Texto.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      success: true,
      message: "OCR deletado com sucesso",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}
