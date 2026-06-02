import { Request, Response } from "express";
import prisma from "../prisma";
import Analise from "../entities/Analise";
import { analisarGolpe } from "../services/gemini.service";
import { NivelRisco, TipoAnalise } from "../enums/enums";

export async function enviarAnalise(req: Request, res: Response) {
  try {
    const { usuario_id, tipo, descricao, imagem_url } = req.body;

    if (!usuario_id || !tipo) {
      return res.status(400).json({
        success: false,
        message: "usuario_id e tipo são obrigatórios",
      });
    }

    if (tipo !== TipoAnalise.TEXTO && tipo !== TipoAnalise.IMAGEM) {
      return res.status(400).json({
        success: false,
        message: "tipo inválido",
      });
    }

    if (tipo === TipoAnalise.TEXTO && !descricao) {
      return res.status(400).json({
        success: false,
        message: "descricao é obrigatória",
      });
    }

    if (tipo === TipoAnalise.IMAGEM && !imagem_url) {
      return res.status(400).json({
        success: false,
        message: "imagem_url é obrigatória",
      });
    }

    const usuario = await prisma.usuario.findUnique({
      where: {
        id: Number(usuario_id),
      },
    });

    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: "Usuário não encontrado",
      });
    }

    const novaAnalise = await prisma.analise.create({
      data: {
        usuario_id: Number(usuario_id),

        tipo,

        descricao: descricao ?? null,

        imagem_url: imagem_url ?? null,

        data_analise: new Date(),
      },
    });

    const resultadoIA = await analisarGolpe(descricao || "");

    const resultado = await prisma.resultadoAnalise.create({
      data: {
        analise_id: novaAnalise.id,

        score_risco: Number(resultadoIA.score),

        nivel_risco: resultadoIA.nivel_risco as NivelRisco,

        explicacao: resultadoIA.explicacao,
      },
    });

    if (Array.isArray(resultadoIA.motivos)) {
      for (const descricaoMotivo of resultadoIA.motivos) {
        let motivo = await prisma.motivoRisco.findFirst({
          where: {
            descricao: descricaoMotivo,
          },
        });

        if (!motivo) {
          motivo = await prisma.motivoRisco.create({
            data: {
              descricao: descricaoMotivo,
            },
          });
        }

        await prisma.resultado_Motivos.create({
          data: {
            resultado_id: resultado.id,

            motivo_id: motivo.id,
          },
        });
      }
    }

    const analise = new Analise(
      novaAnalise.id,
      novaAnalise.usuario_id,
      novaAnalise.tipo as TipoAnalise,
      novaAnalise.data_analise,
      novaAnalise.descricao,
      novaAnalise.imagem_url,
    );

    return res.status(201).json({
      success: true,

      message: "Análise criada com sucesso",

      data: {
        analise: {
          id: analise.getId,

          usuario_id: analise.getUsuarioId,

          tipo: analise.getTipo,

          descricao: analise.getDescricao,

          imagem_url: analise.getImagemUrl,

          data_analise: analise.getDataAnalise,
        },

        resultado: {
          id: resultado.id,

          score_risco: resultado.score_risco,

          nivel_risco: resultado.nivel_risco as NivelRisco,

          explicacao: resultado.explicacao,

          motivos: resultadoIA.motivos,
        },
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,

      message: (error as Error).message || "Erro interno do servidor",
    });
  }

}

export async function listarAnalises(req: Request, res: Response) {
  try {
    const analises = await prisma.analise.findMany({
      include: {
        resultado: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Análises listadas com sucesso",
      data: analises,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function obterAnalise(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID da análise é obrigatório",
      });
    }

    const analise = await prisma.analise.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        resultado: true,
      },
    });

    if (!analise) {
      return res.status(404).json({
        success: false,
        message: "Análise não encontrada",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Análise obtida com sucesso",
      data: analise,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function deletarAnalise(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID da análise é obrigatório",
      });
    }

    const analiseExistente = await prisma.analise.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!analiseExistente) {
      return res.status(404).json({
        success: false,
        message: "Análise não encontrada",
      });
    }

    await prisma.analise.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      success: true,
      message: "Análise deletada com sucesso",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

