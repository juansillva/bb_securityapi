import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../prisma';
import { Prisma } from '@prisma/client';
import Usuario from '../entities/Usuario';

const formatarUsuario = (usuario: any) => {
    const { senha_hash, ...usuarioSemSenha } = usuario;
    return usuarioSemSenha;
};

export async function criarUsuario(req: Request, res: Response) {
    const { nome, email, senha, consentimento_dados } = req.body;
    try {

        const usuarioExistente = await prisma.usuario.findUnique({
            where: { email }
        });

        if (usuarioExistente) {
            return res.status(400).json({
                success: false,
                message: 'Email já cadastrado',
                erros: [{ campo: 'email', mensagem: 'Email já cadastrado' }]
            });
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        const novoUsuario = await prisma.usuario.create({
            data: {
                nome,
                email,
                senha_hash: senhaHash,
                consentimento_dados: consentimento_dados ?? false
            }
        });

        // Criar instância da classe Usuario
        const usuario = new Usuario(
            novoUsuario.id,
            novoUsuario.nome,
            novoUsuario.email,
            novoUsuario.senha_hash,
            novoUsuario.consentimento_dados,
            novoUsuario.data_criacao,
            novoUsuario.ultimo_acesso,
            []
        );

        return res.status(201).json({
            success: true,
            message: 'Usuário criado com sucesso',
            data: {
                id: usuario.getId(),
                nome: usuario.getNome(),
                email: usuario.getEmail(),
                consentimento_dados: usuario.getConsentimentoDados(),
                data_criacao: usuario.getDataCriacao()
            }
        });
    } catch (error: any) {
        console.error('Erro ao criar usuário:', error);
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                return res.status(409).json({
                    success: false,
                    message: 'Email já cadastrado',
                    erros: [{ campo: 'email', mensagem: 'Email já cadastrado' }]
                });
            }
        }

        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor ao criar usuário'
        });
    }
}

// LOGIN - Autenticar usuário
export async function login(req: Request, res: Response) {
    const { email, senha } = req.body;

    try {
        // Validar entrada
        if (!email || !senha) {
            return res.status(400).json({
                success: false,
                message: 'Email e senha são obrigatórios',
                erros: [
                    { campo: 'email', mensagem: !email ? 'Email é obrigatório' : '' },
                    { campo: 'senha', mensagem: !senha ? 'Senha é obrigatória' : '' }
                ].filter(e => e.mensagem)
            });
        }

        // Buscar usuário por email
        const usuario = await prisma.usuario.findUnique({
            where: { email }
        });

        if (!usuario) {
            return res.status(401).json({
                success: false,
                message: 'Email ou senha inválidos'
            });
        }

        // Validar senha
        const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);

        if (!senhaValida) {
            return res.status(401).json({
                success: false,
                message: 'Email ou senha inválidos'
            });
        }

        // Atualizar último acesso
        await prisma.usuario.update({
            where: { id: usuario.id },
            data: { ultimo_acesso: new Date() }
        });

        // Gerar JWT token
        const token = jwt.sign(
            {
                id: usuario.id,
                email: usuario.email,
                nome: usuario.nome
            },
            process.env.JWT_SECRET || 'seu_secret_key_aqui',
            {
                expiresIn: '24h'
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Login realizado com sucesso',
            data: {
                token,
                usuario: {
                    id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email,
                    consentimento_dados: usuario.consentimento_dados,
                    data_criacao: usuario.data_criacao,
                    ultimo_acesso: usuario.ultimo_acesso
                }
            }
        });
    } catch (error) {
        console.error('Erro ao fazer login:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor ao fazer login'
        });
    }
}

// READ - Obter usuário por ID
export async function obterUsuario(req: Request, res: Response) {
    const { id } = req.params;

    try {
        const usuario = await prisma.usuario.findUnique({
            where: { id: Number(id) },
            include: { analises: true }
        });

        if (!usuario) {
            return res.status(404).json({
                success: false,
                message: 'Usuário não encontrado'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Usuário obtido com sucesso',
            data: formatarUsuario(usuario)
        });
    } catch (error) {
        console.error('Erro ao obter usuário:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor ao obter usuário'
        });
    }
}

// READ - Listar todos os usuários com paginação
export async function listarUsuarios(req: Request, res: Response) {
    try {
        const page = req.query.page;
        const limit = req.query.limit;

        // paginação (sem validação explícita)

        const pageNum = Number(page) || 1;
        const limitNum = Number(limit) || 10;
        const skip = (pageNum - 1) * limitNum;

        const [usuarios, total] = await Promise.all([
            prisma.usuario.findMany({
                skip,
                take: limitNum,
                select: {
                    id: true,
                    nome: true,
                    email: true,
                    data_criacao: true
                }
            }),
            prisma.usuario.count()
        ]);

        return res.status(200).json({
            success: true,
            message: 'Usuários listados com sucesso',
            data: usuarios,
            pagination: {
                page: pageNum,
                limit: limitNum,
                total,
                pages: Math.ceil(total / limitNum)
            }
        });
    } catch (error) {
        console.error('Erro ao listar usuários:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor ao listar usuários'
        });
    }
}

// UPDATE - Atualizar usuário
export async function atualizarUsuario(req: Request, res: Response) {
    const { id } = req.params;
    const { nome, email, senha } = req.body;

    try {
        // (sem validação de ID)
        // Verificar se usuário existe
        const usuarioExistente = await prisma.usuario.findUnique({
            where: { id: Number(id) }
        });

        if (!usuarioExistente) {
            return res.status(404).json({
                success: false,
                message: 'Usuário não encontrado'
            });
        }

        // (sem validação de atualização)

        // Preparar dados para atualização
        const dadosAtualizacao: any = {};

        if (nome !== undefined) {
            dadosAtualizacao.nome = nome;
        }

        if (email !== undefined) {
            // Verificar se novo email já existe
            if (email !== usuarioExistente.email) {
                const emailJaExiste = await prisma.usuario.findUnique({
                    where: { email }
                });
                if (emailJaExiste) {
                    return res.status(400).json({
                        success: false,
                        message: 'Email já cadastrado',
                        erros: [{ campo: 'email', mensagem: 'Email já cadastrado' }]
                    });
                }
            }
            dadosAtualizacao.email = email;
        }

        if (senha !== undefined) {
            dadosAtualizacao.senha_hash = await bcrypt.hash(senha, 10);
        }

        const usuarioAtualizado = await prisma.usuario.update({
            where: { id: Number(id) },
            data: dadosAtualizacao
        });

        return res.status(200).json({
            success: true,
            message: 'Usuário atualizado com sucesso',
            data: formatarUsuario(usuarioAtualizado)
        });
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor ao atualizar usuário'
        });
    }
}

// DELETE - Deletar usuário
export async function deletarUsuario(req: Request, res: Response) {
    const { id } = req.params;

    try {
        // (sem validação de ID)
        // Verificar se usuário existe
        const usuarioExistente = await prisma.usuario.findUnique({
            where: { id: Number(id) },
            include: { analises: true }
        });

        if (!usuarioExistente) {
            return res.status(404).json({
                success: false,
                message: 'Usuário não encontrado'
            });
        }

        // Avisar se tem análises relacionadas
        if (usuarioExistente.analises.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Usuário possui ${usuarioExistente.analises.length} análise(s). Delete as análises primeiro ou use force=true para deletar tudo.`
            });
        }

        await prisma.usuario.delete({
            where: { id: Number(id) }
        });

        return res.status(200).json({
            success: true,
            message: 'Usuário deletado com sucesso'
        });
    } catch (error) {
        console.error('Erro ao deletar usuário:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor ao deletar usuário'
        });
    }
}

// UPDATE - Atualizar consentimento de dados
export async function atualizarConsentimentoDados(req: Request, res: Response) {
    const { id } = req.params;
    const { consentimento_dados } = req.body;

    try {
        if (typeof consentimento_dados !== 'boolean') {
            return res.status(400).json({
                success: false,
                message: 'consentimento_dados deve ser um booleano'
            });
        }

        const usuarioExistente = await prisma.usuario.findUnique({
            where: { id: Number(id) }
        });

        if (!usuarioExistente) {
            return res.status(404).json({
                success: false,
                message: 'Usuário não encontrado'
            });
        }

        const usuarioAtualizado = await prisma.usuario.update({
            where: { id: Number(id) },
            data: { consentimento_dados }
        });

        return res.status(200).json({
            success: true,
            message: 'Consentimento de dados atualizado com sucesso',
            data: {
                id: usuarioAtualizado.id,
                email: usuarioAtualizado.email,
                consentimento_dados: usuarioAtualizado.consentimento_dados
            }
        });
    } catch (error) {
        console.error('Erro ao atualizar consentimento:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor ao atualizar consentimento'
        });
    }
}

// READ - Listar usuários por consentimento
export async function listarPorConsentimento(req: Request, res: Response) {
    const { consentimento } = req.query;

    try {
        if (consentimento === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Parâmetro consentimento é obrigatório'
            });
        }

        const consentimentoBool = consentimento === 'true' || consentimento === '1';

        const usuarios = await prisma.usuario.findMany({
            where: {
                consentimento_dados: consentimentoBool
            },
            select: {
                id: true,
                nome: true,
                email: true,
                consentimento_dados: true,
                data_criacao: true,
                ultimo_acesso: true
            }
        });

        return res.status(200).json({
            success: true,
            message: `Usuários com consentimento=${consentimentoBool} listados com sucesso`,
            data: usuarios
        });
    } catch (error) {
        console.error('Erro ao listar usuários por consentimento:', error);
        return res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
}