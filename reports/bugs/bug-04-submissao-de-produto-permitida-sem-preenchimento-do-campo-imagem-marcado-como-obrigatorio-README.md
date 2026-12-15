# [BUG-04] Submissão de produto permitida sem preenchimento do campo "Imagem" marcado como obrigatório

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

No formulário de cadastro de produtos, o campo **"Imagem"** encontra-se sinalizado como obrigatório (`*`). No entanto, ao preencher apenas os restantes campos válidos e deixar o campo **"Imagem"** vazio, o sistema permite a submissão e conclui o cadastro do produto sem apresentar qualquer validação ou erro.

---

## 1. Comportamento & Oráculo

### Comportamento Observado (Atual)
O formulário de cadastro de produtos permite submeter e concluir o registo de um produto mesmo sem selecionar qualquer ficheiro no campo "Imagem", apesar de o campo aparecer marcado visualmente como obrigatório (*).

### Comportamento Esperado
Se o campo "Imagem" for obrigatório, a submissão deve ser bloqueada com mensagem de erro; se for opcional (como no endpoint POST /produtos), a indicação visual de obrigatório deve ser removida da interface.

### Oráculo (Porque é que isto é um bug?)
_Não especificado._

---

## 2. Passos para Reproduzir

* **Pré-condições:** Utilizador autenticado como administrador (`administrador: "true"`). Acesso à página de cadastro de produtos (`/admin/cadastrarprodutos`)
* **Taxa de Reprodução:** Sempre (100% — 5/5 tentativas)

1. Preencher os campos **Nome**, **Preço**, **Descrição** e **Quantidade** com valores válidos.
2. Não selecionar nenhum ficheiro no campo **"Imagem"** (marcado visualmente como obrigatório).
3. Clicar no botão **"Cadastrar"**.

---

## 3. Investigação & Isolamento

### Notas de Isolamento & Análise
_Sem notas adicionais de isolamento._

### Impacto no Utilizador e no Negócio
Gera inconsistência entre o que a interface indica ao utilizador e a validação real do formulário/API, podendo induzir dúvidas sobre requisitos obrigatórios no cadastro de produtos.

### Workaround
Nenhum necessário para concluir o cadastro sem imagem; caso seja obrigatória uma imagem para o produto, anexar manualmente um ficheiro antes de submeter.

---

## 4. Evidências & Anexos

### Logs / Stack Trace / Resposta de API
_Sem logs anexados._

### Referências & Ficheiros
* _Sem anexos referenciados._