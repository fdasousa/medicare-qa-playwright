# [BUG-05] Campo "Descrição" sem limite de caracteres provoca desformatação do layout com texto extenso

| Campo | Detalhe |
| :--- | :--- |
| **Severidade / Impacto** | **Moderado** |
| **Prioridade** | P2 - Alta |
| **Taxa de Reprodução** | Sempre (100% — 5/5 tentativas) |
| **Versão / Build** | `Não especificada` |
| **SO & Browser / Dispositivo** | Windows / Chrome |
| **Ambiente & Perfil de Teste** | Ambiente público partilhado (front.serverest.dev / serverest.dev) — Administrador |

---

## 📝 Resumo

O campo "Descrição" não limita o comprimento do texto inserido e, quando preenchido com um texto muito extenso, a página fica desformatada na interface.

---

## 1. Comportamento & Oráculo

### Comportamento Observado (Atual)
O campo "Descrição" não limita o tamanho do texto introduzido e a página fica desformatada ao submeter/apresentar um texto muito extenso.

### Comportamento Esperado
O campo deve ter limite de caracteres validado e a interface deve conter textos longos sem quebrar o layout.

### Oráculo (Porque é que isto é um bug?)
_Não especificado._

---

## 2. Passos para Reproduzir

* **Pré-condições:** Utilizador autenticado como administrador em [https://front.serverest.dev/admin/cadastrarprodutos]
* **Taxa de Reprodução:** Sempre (100% — 5/5 tentativas)

1. Preencher campos válidos, inserir texto muito extenso em "Descrição", clicar em "Cadastrar" e verificar a apresentação na página/listagem.

---

## 3. Investigação & Isolamento

### Notas de Isolamento & Análise
_Sem notas adicionais de isolamento._

### Impacto no Utilizador e no Negócio
Prejudica a legibilidade e a experiência visual na gestão de produtos quando descrições longas são utilizadas.

### Workaround
Utilizar descrições curtas no cadastro de produtos.

---

## 4. Evidências & Anexos

### Logs / Stack Trace / Resposta de API
_Sem logs anexados._

### Referências & Ficheiros
* _Sem anexos referenciados._