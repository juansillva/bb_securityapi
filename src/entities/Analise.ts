import { TipoAnalise } from "../enums/enums";

export default class Analise {
	constructor(
		private id: number,
		private usuario_id: number,
		private tipo: TipoAnalise,
		private data_analise: Date,
		private descricao?: string | null,
		private imagem_url?: string | null
	) {}


	get getId(): number {
		return this.id;
	}

	get getUsuarioId(): number {
		return this.usuario_id;
	}

	get getTipo(): TipoAnalise {
		return this.tipo;
	}

	get getDescricao(): string | null | undefined {
		return this.descricao;
	}

	get getImagemUrl(): string | null | undefined {
		return this.imagem_url;
	}

	get getDataAnalise(): Date {
		return this.data_analise;
	}

	set setId(id: number) {
		this.id = id;
	}

	set setUsuarioId(usuario_id: number) {
		this.usuario_id = usuario_id;
	}

	set setTipo(tipo: TipoAnalise) {
		this.tipo = tipo;
	}

	set setDescricao(descricao: string | null | undefined) {
		this.descricao = descricao;
	}

	set setImagemUrl(imagem_url: string | null | undefined) {
		this.imagem_url = imagem_url;
	}

	set setDataAnalise(data_analise: Date) {
		this.data_analise = data_analise;
	}
}