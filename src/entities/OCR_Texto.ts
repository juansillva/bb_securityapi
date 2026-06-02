export default class OCR_Texto {
    constructor(
        private id: number,
        private analise_id: number,
        private texto_extraido: string
    ) {}

    get getId(): number {
        return this.id;
    }

    get getAnaliseId(): number {
        return this.analise_id;
    }

    get getTextoExtraido(): string {
        return this.texto_extraido;
    }

    set setId(id: number) {
        this.id = id;
    }

    set setAnaliseId(analise_id: number) {
        this.analise_id = analise_id;
    }

    set setTextoExtraido(texto_extraido: string) {
        this.texto_extraido = texto_extraido;
    }
}
