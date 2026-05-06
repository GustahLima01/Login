
// Pré-requisitos:
// Declare um vetor contendo informações sobre usuários de um site, contendo as propriedades: id, nome, email, senha e expirado (boleano, pode ser true ou false). Adicione ao menos um dos usuarios como expirado sendo true.

// Desafio:
// Construa uma função de para realizar login. Quem usar a função deverá receber uma mensagem dizendo que o login foi realizado com sucesso caso exista um usuário com email e senha iguais aos informados. A função deve dizer que as credenciais expiraram caso expirado for true. A função também tem que dizer que as credenciais estão incorretas caso o email não exista ou a senha esteja incorreta para aquele email.

// Testes:
// Escreva 4 testes: 1) Sucesso, 2) Credencial expirada, 3) Usuario não encontrado e 4) Senha incorreta para o usuário encontrado.

// Exemplo:
// fazerLogin('email@existente.com', 'senhaCerta123'); -> 'Login realizado com sucesso'
// fazerLogin('credencial@expirada.com', 'senhaCerta123'); -> Renove suas credenciais

// Entrega:
// Suba seu código no Github e entregue o link via plataforma do PGATS até o dia 10 de maio às 23:59:59.

const usuarios = [
    {
        id: 1,
        nome:  'Gustavo Lima',
        email: 'glima@teste.com',
        senha: 'gl@123456789',
        expirado: false
    },
    {
        id: 2,
        nome:  'Julio de Lima',
        email: 'jlima@teste.com',
        senha: 'jl@123456789',
        expirado: true
    },
    {
        id: 3,
        nome:  'Otniel de Lima',
        email: 'olima@teste.com',
        senha: 'ol@123456789',
        expirado: true
    }
]

export function realizarLogin(email, senha){
    
    for(let i = 0; i < usuarios.length; i++){
        if(usuarios[i].email == email){

            if(usuarios[i].senha == senha){

                if(!usuarios[i].expirado){
                    return "Login realizado com sucesso."
                }
                throw new Error('Credencial expirada.')
            }
            throw new Error('Senha incorreta.')
        }
    }

    throw new Error('Usuario não encontrado.')

}