import prisma from "../prisma";

export interface GolpeMatchResult {
  golpe_id: number;
  confianca_match: number;
  descricao: string;
  tipo_golpe: string;
}

/**
 * Compara o texto da análise com padrões de golpe conhecidos
 * Retorna os golpes que combinam com a análise
 */
export async function matchearGolpes(
  analise_id: number,
  texto: string
): Promise<GolpeMatchResult[]> {
  try {
    // Buscar todos os golpes base
    const golpes = await prisma.golpeBase.findMany();

    const matches: GolpeMatchResult[] = [];

    // Calcular confiança de match para cada golpe
    for (const golpe of golpes) {
      const confianca = calcularConfiancaMatch(texto, golpe.padrao_texto || "");

      if (confianca > 0.3) {
        // Threshold mínimo de 30%
        matches.push({
          golpe_id: golpe.id,
          confianca_match: confianca,
          descricao: golpe.descricao,
          tipo_golpe: golpe.tipo_golpe,
        });
      }
    }

    // Ordenar por confiança decrescente
    matches.sort((a, b) => b.confianca_match - a.confianca_match);

    // Salvar matches no banco
    for (const match of matches) {
      await prisma.analise_Golpes.create({
        data: {
          analise_id,
          golpe_id: match.golpe_id,
          confianca_match: match.confianca_match,
        },
      });
    }

    return matches;
  } catch (error) {
    console.error("Erro ao matchear golpes:", error);
    throw error;
  }
}

/**
 * Calcula confiança de match entre texto e padrão
 * Usa análise de similaridade simples (pode ser melhorado com ML)
 */
function calcularConfiancaMatch(texto: string, padrao: string): number {
  if (!padrao) return 0;

  const textoLower = texto.toLowerCase();
  const padraoLower = padrao.toLowerCase();

  // Contar palavras do padrão que aparecem no texto
  const palavras = padraoLower.split(/\s+/);
  let matches = 0;

  for (const palavra of palavras) {
    if (palavra.length > 2 && textoLower.includes(palavra)) {
      matches++;
    }
  }

  // Calcular percentual de match
  const confianca = matches / Math.max(palavras.length, 1);
  return Math.min(confianca, 1.0); // Máximo 100%
}

/**
 * Obtém todos os golpes associados a uma análise
 */
export async function obterGolpesAnalise(analise_id: number) {
  try {
    const golpes = await prisma.analise_Golpes.findMany({
      where: {
        analise_id,
      },
      include: {
        golpe: true,
      },
      orderBy: {
        confianca_match: "desc",
      },
    });

    return golpes;
  } catch (error) {
    console.error("Erro ao obter golpes da análise:", error);
    throw error;
  }
}

/**
 * Cria um novo padrão de golpe
 */
export async function criarPadraoGolpe(
  descricao: string,
  tipo_golpe: string,
  padrao_texto: string,
  nivel_risco_padrao: string
) {
  try {
    const novoGolpe = await prisma.golpeBase.create({
      data: {
        descricao,
        tipo_golpe,
        padrao_texto,
        nivel_risco_padrao: nivel_risco_padrao as any,
      },
    });

    return novoGolpe;
  } catch (error) {
    console.error("Erro ao criar padrão de golpe:", error);
    throw error;
  }
}

/**
 * Lista estatísticas de golpes detectados
 */
export async function obterEstatisticasGolpes() {
  try {
    const totalGolpes = await prisma.golpeBase.count();

    const golpesComDeteccoes = await prisma.golpeBase.findMany({
      include: {
        _count: {
          select: {
            analises: true,
          },
        },
      },
    });

    const estatisticas = golpesComDeteccoes.map((golpe) => ({
      id: golpe.id,
      tipo_golpe: golpe.tipo_golpe,
      total_deteccoes: golpe._count.analises,
    }));

    return {
      total_golpes: totalGolpes,
      por_tipo: estatisticas,
    };
  } catch (error) {
    console.error("Erro ao obter estatísticas:", error);
    throw error;
  }
}
