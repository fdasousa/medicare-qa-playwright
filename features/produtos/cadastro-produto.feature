# language: en
Feature: Cadastro de produto

  @CT001 @positivo
  Scenario: Cadastrar um produto valido
    Given que estou autenticado como administrador
    When registo um novo produto válido no frontend
    Then o produto deve aparecer na listagem de produtos