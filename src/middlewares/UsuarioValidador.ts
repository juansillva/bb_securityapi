interface ErroValidacao {
    campo: string;
    mensagem: string;
}

interface DadosCriarUsuario {
    nome?: any;
    email?: any;
    senha?: any;
    consentimento_dados?: any;
}

interface DadosAtualizarUsuario {
    nome?: any;
    email?: any;
    senha?: any;
    consentimento_dados?: any;
}

export default class UsuarioValidador {
    private erros: ErroValidacao[] = [];

    /**
     * Valida email com regex
     */
    private validarFormatoEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    private validarStringNaoVazia(valor: string, nomeCampo: string): boolean {
        if (!valor || typeof valor !== 'string' || valor.trim() === '') {
            this.erros.push({
                campo: nomeCampo,
                mensagem: `${nomeCampo} não pode estar vazio`
            });
            return false;
        }
        return true;
    }

    /**
     * Valida se valor é booleano
     */
    private validarBooleano(valor: any): boolean {
        return typeof valor === 'boolean';
    }

  

    /**
     * Valida ID do usuário
     */
    public validarId(id: string | number): {
        valido: boolean;
        erro?: string;
    } {
        const idNumber = Number(id);

        if (!id || isNaN(idNumber)) {
            return {
                valido: false,
                erro: 'ID inválido'
            };
        }

        if (idNumber <= 0) {
            return {
                valido: false,
                erro: 'ID deve ser maior que 0'
            };
        }

        return {
            valido: true
        };
    }

    /**
     * Valida paginação
     */
    public validarPaginacao(page: any, limit: any): {
        valido: boolean;
        erro?: string;
    } {
        const pageNum = Number(page) || 1;
        const limitNum = Number(limit) || 10;

        if (pageNum < 1) {
            return {
                valido: false,
                erro: 'Page deve ser maior que 0'
            };
        }

        if (limitNum < 1 || limitNum > 100) {
            return {
                valido: false,
                erro: 'Limit deve estar entre 1 e 100'
            };
        }

        return {
            valido: true
        };
    }
}
