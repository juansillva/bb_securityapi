import Analise from "./Analise";

export default class Usuario { 
    constructor(
        private id: number,
        private nome: string,
        private email: string,
        private senha_hash: string,
        private consentimento_dados: boolean,
        private data_criacao: Date,
        private ultimo_acesso: Date | null,
        private analises: Analise[]
    ){}

    public getId(): number {
        return this.id;
    }

    public getNome(): string {
        return this.nome;
    }  

    public getEmail(): string {
        return this.email;
    }

    public getSenhaHash(): string {
        return this.senha_hash;
    }

    public getConsentimentoDados(): boolean {
        return this.consentimento_dados;
    }

    public getDataCriacao(): Date {
        return this.data_criacao;
    }

    public getUltimoAcesso(): Date | null {
        return this.ultimo_acesso;
    }

    public getAnalises(): Analise[] {
        return this.analises;
    }

    public setConsentimentoDados(consentimento: boolean): void {
        this.consentimento_dados = consentimento;
    }

    public setUltimoAcesso(data: Date): void {
        this.ultimo_acesso = data;
    }
}
  
  