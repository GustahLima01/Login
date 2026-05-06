import {realizarLogin} from '../src/login.js';
import assert from 'node:assert';

describe('Teste relacionado a login', function(){
    it('Login realizado com sucesso ', function(){
        //Arrange
        const email = 'glima@teste.com';
        const senha = 'gl@123456789';
        const mensagemDeSucesso = 'Login realizado com sucesso.'
        
        //Act
        const retornoDaMensagem = realizarLogin(email, senha)

        //Assert
        assert.equal(mensagemDeSucesso, retornoDaMensagem)
    });

    it('Usuário com credencial expirada', function(){
        //Arrange
        const email = 'jlima@teste.com';
        const senha = 'jl@123456789';

        //Act $ Assert
        assert.throws(
            function(){realizarLogin(email, senha)},{
                message: 'Credencial expirada.'
            });

    });

    it('Usuario não encontrado', function(){

        //Arrange
        const email = 'outro@teste.com';
        const senha = '';

        //Act & Assert
        assert.throws(
            function (){realizarLogin(email, senha)},{
                message: 'Usuario não encontrado.'
            }
        )
    });

    it('Validação de senha incorreta', function(){

        //Arrange
        const email = 'olima@teste.com';
        const senha = 'xxx';

        //Act & Assert
        assert.throws(
            function (){realizarLogin(email, senha)},{
                message: 'Senha incorreta.'
            }
        )
    });
});
