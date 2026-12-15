# language: en
Feature: Validação do upload de imagem de produtos

  Background:
    Given que estou na página de cadastro de produtos

  @CT001 @positivo
  Scenario: Permitir upload de imagem PNG válida
    Given que preencho todos os campos com dados válidos
    And seleciono uma imagem PNG válida
    Then a imagem selecionada deve ser "produto.png"
    When clico no botão "Cadastrar"
    Then o produto deve ser cadastrado com sucesso

  @CT002 @positivo
  Scenario: Permitir upload de imagem JPG válida
    Given que preencho todos os campos com dados válidos
    And seleciono uma imagem JPG válida
    Then a imagem selecionada deve ser "produto.jpg"
    When clico no botão "Cadastrar"
    Then o produto deve ser cadastrado com sucesso

  @CT003 @negativo
  Scenario: Impedir cadastro sem imagem
    Given que preencho todos os campos com dados válidos
    And não seleciono nenhuma imagem
    When clico no botão "Cadastrar"
    Then o produto não deve ser cadastrado

  @CT004 @negativo
  Scenario: Impedir upload de ficheiro com formato não permitido
    Given que preencho todos os campos com dados válidos
    And seleciono um ficheiro com formato não permitido
    When clico no botão "Cadastrar"
    Then o produto não deve ser cadastrado
