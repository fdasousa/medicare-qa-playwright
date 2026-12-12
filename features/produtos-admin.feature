# language: pt
Funcionalidade: Gestão de produtos pelo administrador

  Cenário: Administrador regista um produto válido e visualiza-o na listagem
    Dado que estou autenticado como administrador
    Quando registo um novo produto válido no frontend
    Então o produto deve aparecer na listagem de produtos