export default class MotivoRisco {
    constructor(
        private id: number,
        private descricao: string
    ) {}

    get getId(): number {
        return this.id;
    }

    get getDescricao(): string {
        return this.descricao;
    }

    set setId(id: number) {
        this.id = id;
    }

    set setDescricao(descricao: string) {
        this.descricao = descricao;
    }
}
