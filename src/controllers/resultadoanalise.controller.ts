import { Request, Response } from "express";
import prisma from "../prisma";
import ResultadoAnalise from "../entities/ResultadoAnalise";
import { NivelRisco } from "../enums/enums";

export async function listarResultados(req: Request, res: Response) {
  try {
    const resultados = await prisma.resultadoAnalise.findMany({
      include: {
        analise: true,
        motivos: {
          include: {
            motivo: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Resultados listados com sucesso",
      data: resultados,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function obterResultado(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID do resultado é obrigatório",
      });
    }

    const resultado = await prisma.resultadoAnalise.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        analise: true,
        motivos: {
          include: {
            motivo: true,
          },
        },
      },
    });

    if (!resultado) {
      return res.status(404).json({
        success: false,
        message: "Resultado não encontrado",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Resultado obtido com sucesso",
      data: resultado,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function obterResultadosPorAnalise(
  req: Request,
  res: Response
) {
  try {
    const { analise_id } = req.params;

    if (!analise_id) {
      return res.status(400).json({
        success: false,
        message: "ID da análise é obrigatório",
      });
    }

    const resultado = await prisma.resultadoAnalise.findUnique({
      where: {
        analise_id: Number(analise_id),
      },
      include: {
        motivos: {
          include: {
            motivo: true,
          },
        },
      },
    });

    if (!resultado) {
      return res.status(404).json({
        success: false,
        message: "Resultado não encontrado para esta análise",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Resultado obtido com sucesso",
      data: resultado,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function listarResultadosPorNivel(req: Request, res: Response) {
  try {
    const { nivel_risco } = req.query;

    if (!nivel_risco) {
      return res.status(400).json({
        success: false,
        message: "Nível de risco é obrigatório",
      });
    }

    if (
      nivel_risco !== "BAIXO" &&
      nivel_risco !== "MEDIO" &&
      nivel_risco !== "ALTO"
    ) {
      return res.status(400).json({
        success: false,
        message: "Nível de risco inválido",
      });
    }

    const resultados = await prisma.resultadoAnalise.findMany({
      where: {
        nivel_risco: nivel_risco as NivelRisco,
      },
      include: {
        analise: true,
        motivos: {
          include: {
            motivo: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Resultados filtrados com sucesso",
      data: resultados,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function deletarResultado(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID do resultado é obrigatório",
      });
    }

    const resultadoExistente = await prisma.resultadoAnalise.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!resultadoExistente) {
      return res.status(404).json({
        success: false,
        message: "Resultado não encontrado",
      });
    }

    await prisma.resultadoAnalise.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      success: true,
      message: "Resultado deletado com sucesso",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}
