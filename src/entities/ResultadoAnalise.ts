import { NivelRisco } from "../enums/enums";

export default class ResultadoAnalise {
    constructor(
        private id: number,
        private analise_id: number,
        private nivel_risco: NivelRisco,
        private score_risco: number,
        private explicacao: string,
        private data_resultado: Date,
    ) {}

    get getId() {
        return this.id;
    }

    get getAnaliseId() {
        return this.analise_id;
    }

    get getNivelRisco() {
        return this.nivel_risco;
    }

    get getScoreRisco() {
        return this.score_risco;
    }

    get getExplicacao() {
        return this.explicacao;
    }

    get getDataResultado() {
        return this.data_resultado;
    }

    set setId(id: number) {
        this.id = id;
    }

    set setAnaliseId(analise_id: number) {
        this.analise_id = analise_id;
    }

    set setNivelRisco(nivel_risco: NivelRisco) {
        this.nivel_risco = nivel_risco;
    }

    set setScoreRisco(score_risco: number) {
        this.score_risco = score_risco;
    }

    set setExplicacao(explicacao: string) {
        this.explicacao = explicacao;
    }

    set setDataResultado(data_resultado: Date) {
        this.data_resultado = data_resultado;
    }
}