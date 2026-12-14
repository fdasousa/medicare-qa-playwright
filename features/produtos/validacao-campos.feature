# language: en
Feature: Validação dos campos do produto

  Background:
    Given que estou na página de cadastro de produtos

  @CT001 @negativo
  Scenario: Validar obrigatoriedade do campo Nome
    Given que preencho todos os campos com dados válidos
    And deixo o campo "Nome" vazio
    When clico no botão "Cadastrar"
    Then o produto não deve ser cadastrado
    And é apresentada uma mensagem de erro a informar que "Nome" é um campo obrigatório

  @CT002 @positivo
  Scenario: Validar nome do produto com caracteres válidos
    Given que preencho todos os campos com dados válidos
    And introduzo um nome válido único no campo "Nome"
    When clico no botão "Cadastrar"
    Then o produto deve ser cadastrado com sucesso

  @CT003 @negativo
  Scenario: Validar nome preenchido apenas com espaços
    Given que preencho todos os campos com dados válidos
    And introduzo apenas espaços no campo "Nome"
    When clico no botão "Cadastrar"
    Then o produto não deve ser cadastrado
    And é apresentada uma mensagem de erro a informar que "Nome" é um campo obrigatório

  @CT004 @negocio
  Scenario: Validar cadastro de produto com nome duplicado
    Given que existe um produto cadastrado com o nome "Computador Portátil"
    And preencho todos os campos com dados válidos
    And introduzo "Computador Portátil" no campo "Nome"
    When clico no botão "Cadastrar"
    Then é apresentada a mensagem de erro "Já existe produto com esse nome"

  @CT005 @negativo
  Scenario: Validar obrigatoriedade do campo Preço
    Given que preencho todos os campos com dados válidos
    And deixo o campo "Preço" vazio
    When clico no botão "Cadastrar"
    Then o produto não deve ser cadastrado
    And é apresentada a mensagem de erro "Preco deve ser um número"

  @CT006 @positivo
  Scenario: Validar preço positivo
    Given que preencho todos os campos com dados válidos
    And introduzo "25" no campo "Preço"
    When clico no botão "Cadastrar"
    Then o produto deve ser cadastrado com sucesso

  @CT007 @boundary
  Scenario: Validar preço igual a zero
    Given que preencho todos os campos com dados válidos
    And introduzo "0" no campo "Preço"
    When clico no botão "Cadastrar"
    Then é apresentada a mensagem de erro "Preco deve ser um número positivo"

  @CT008 @negativo
  Scenario: Validar preço negativo
    Given que preencho todos os campos com dados válidos
    And introduzo "-10" no campo "Preço"
    When clico no botão "Cadastrar"
    Then é apresentada a mensagem de erro "Preco deve ser um número positivo"

  @CT009 @negativo
  Scenario: Validar preço com casas decimais
    Given que preencho todos os campos com dados válidos
    And introduzo "25.50" no campo "Preço"
    When clico no botão "Cadastrar"
    Then é apresentada uma validação do browser com os valores "25" e "26"

  @CT010 @negativo
  Scenario: Validar preço com letras
    Given que estou na página de cadastro de produtos
    When tento introduzir "abc" no campo "Preço"
    Then o campo "Preço" não permite a introdução de letras

  @CT011 @negativo
  Scenario: Validar preço com caracteres especiais
    Given que estou na página de cadastro de produtos
    When tento introduzir "@#$" no campo "Preço"
    Then o campo "Preço" não permite a introdução de caracteres especiais

  @CT012 @boundary
  Scenario Outline: Validar preço máximo permitido
    Given que preencho todos os campos com dados válidos
    And introduzo o preço "<valor>"
    When clico no botão "Cadastrar"
    Then o resultado deve corresponder a "<resultado>"

    Examples:
      | valor            | resultado                                     |
      | 9007199254740990 | Produto Cadastrado                            |
      | 9007199254740991 | Produto Cadastrado                            |
      | 9007199254740992 | Preco não pode ser maior que 9007199254740991 |