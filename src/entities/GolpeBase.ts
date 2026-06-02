import { NivelRisco } from "../enums/enums";

export default class GolpeBase {
    constructor(
        private id: number,
        private descricao: string,
        private tipo_golpe: string,
        private nivel_risco_padrao: NivelRisco,
        private padrao_texto?: string | null,
        private data_criacao?: Date
    ) {}

    get getId(): number {
        return this.id;
    }

    get getDescricao(): string {
        return this.descricao;
    }

    get getTipoGolpe(): string {
        return this.tipo_golpe;
    }

    get getNivelRiscoPadrao(): NivelRisco {
        return this.nivel_risco_padrao;
    }

    get getPadraoTexto(): string | null | undefined {
        return this.padrao_texto;
    }

    get getDataCriacao(): Date | undefined {
        return this.data_criacao;
    }

    set setId(id: number) {
        this.id = id;
    }

    set setDescricao(descricao: string) {
        this.descricao = descricao;
    }

    set setTipoGolpe(tipo_golpe: string) {
        this.tipo_golpe = tipo_golpe;
    }

    set setNivelRiscoPadrao(nivel_risco_padrao: NivelRisco) {
        this.nivel_risco_padrao = nivel_risco_padrao;
    }

    set setPadraoTexto(padrao_texto: string | null | undefined) {
        this.padrao_texto = padrao_texto;
    }

    set setDataCriacao(data_criacao: Date) {
        this.data_criacao = data_criacao;
    }
}
