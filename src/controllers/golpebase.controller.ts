import { Request, Response } from "express";
import prisma from "../prisma";
import GolpeBase from "../entities/GolpeBase";
import { NivelRisco } from "../enums/enums";

export async function criarGolpeBase(req: Request, res: Response) {
  try {
    const { descricao, tipo_golpe, padrao_texto, nivel_risco_padrao } =
      req.body;

    if (!descricao || !tipo_golpe || !nivel_risco_padrao) {
      return res.status(400).json({
        success: false,
        message: "descricao, tipo_golpe e nivel_risco_padrao são obrigatórios",
      });
    }

    if (
      nivel_risco_padrao !== NivelRisco.BAIXO &&
      nivel_risco_padrao !== NivelRisco.MEDIO &&
      nivel_risco_padrao !== NivelRisco.ALTO
    ) {
      return res.status(400).json({
        success: false,
        message: "nivel_risco_padrao inválido",
      });
    }

    const novoGolpe = await prisma.golpeBase.create({
      data: {
        descricao,
        tipo_golpe,
        padrao_texto: padrao_texto ?? null,
        nivel_risco_padrao: nivel_risco_padrao as NivelRisco,
      },
    });

    const golpe = new GolpeBase(
      novoGolpe.id,
      novoGolpe.descricao,
      novoGolpe.tipo_golpe,
      novoGolpe.nivel_risco_padrao,
      novoGolpe.padrao_texto,
      novoGolpe.data_criacao
    );

    return res.status(201).json({
      success: true,
      message: "Golpe base criado com sucesso",
      data: {
        id: golpe.getId,
        descricao: golpe.getDescricao,
        tipo_golpe: golpe.getTipoGolpe,
        padrao_texto: golpe.getPadraoTexto,
        nivel_risco_padrao: golpe.getNivelRiscoPadrao,
        data_criacao: golpe.getDataCriacao,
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

export async function listarGolpes(req: Request, res: Response) {
  try {
    const golpes = await prisma.golpeBase.findMany({
      include: {
        analises: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Golpes listados com sucesso",
      data: golpes,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function obterGolpe(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID do golpe é obrigatório",
      });
    }

    const golpe = await prisma.golpeBase.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        analises: true,
      },
    });

    if (!golpe) {
      return res.status(404).json({
        success: false,
        message: "Golpe não encontrado",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Golpe obtido com sucesso",
      data: golpe,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function atualizarGolpe(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { descricao, tipo_golpe, padrao_texto, nivel_risco_padrao } =
      req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID do golpe é obrigatório",
      });
    }

    const golpeExistente = await prisma.golpeBase.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!golpeExistente) {
      return res.status(404).json({
        success: false,
        message: "Golpe não encontrado",
      });
    }

    const golpeAtualizado = await prisma.golpeBase.update({
      where: {
        id: Number(id),
      },
      data: {
        descricao: descricao ?? golpeExistente.descricao,
        tipo_golpe: tipo_golpe ?? golpeExistente.tipo_golpe,
        padrao_texto: padrao_texto ?? golpeExistente.padrao_texto,
        nivel_risco_padrao:
          nivel_risco_padrao ?? golpeExistente.nivel_risco_padrao,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Golpe atualizado com sucesso",
      data: golpeAtualizado,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}

export async function deletarGolpe(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "ID do golpe é obrigatório",
      });
    }

    const golpeExistente = await prisma.golpeBase.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!golpeExistente) {
      return res.status(404).json({
        success: false,
        message: "Golpe não encontrado",
      });
    }

    await prisma.golpeBase.delete({
      where: {
        id: Number(id),
      },
    });

    return res.status(200).json({
      success: true,
      message: "Golpe deletado com sucesso",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Erro interno do servidor",
    });
  }
}
