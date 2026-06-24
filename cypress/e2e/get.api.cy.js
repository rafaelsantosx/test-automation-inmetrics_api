/// <reference types="cypress"/>

describe ('Desafio de API - Trello', () => {

    it ('Chamada efetuada com sucesso com retorno 200', () => {
        cy.request({
            method: 'GET',
            url: 'https://api.trello.com/1/actions/592f11060f95a3d3d46a987a',
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eq(200);

            const nomeLista = response.body.data.list.name;
            cy.log(`O nome da lista é: ${nomeLista}`);
        })
    })
})