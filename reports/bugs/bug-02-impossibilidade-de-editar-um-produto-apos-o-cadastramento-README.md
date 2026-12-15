# [BUG-02] Impossibilidade de editar um produto após o cadastramento

| Campo | Detalhe |
| :--- | :--- |
| **Severidade / Impacto** | **Crítico / Bloqueador** |
| **Prioridade** | P1 - Urgente |
| **Taxa de Reprodução** | Sempre (100% — 5/5 tentativas) |
| **Versão / Build** | `Não especificada` |
| **SO & Browser / Dispositivo** | Windows / Chrome |
| **Ambiente & Perfil de Teste** | STG |

---

## 1. Resumo & Oráculo

### Comportamento Observado (Atual)
Não é possível editar o produto após o seu cadastramento na interface.

### Comportamento Esperado
O administrador deveria conseguir editar os dados de um produto já cadastrado (ou existir ação/fluxo correspondente disponível na aplicação).

### Oráculo (Porque é que isto é um bug?)
[Expectativa do Utilizador] Contraria o comportamento razoável esperado pelo utilizador final.

---

## 2. Passos para Reproduzir

* **Pré-condições:** Utilizador autenticado como administrador (`administrador: "true"`). Existência de pelo menos um produto previamente cadastrado.
* **Taxa de Reprodução:** Sempre (100% — 5/5 tentativas)

1. Aceder à área administrativa de produtos na aplicação web.
2. Cadastrar um novo produto com dados válidos.
3. Navegar para a listagem de produtos / tentar localizar uma ação de edição para o produto cadastrado.

---

## 3. Investigação & Isolamento

### Notas de Isolamento & Análise
Testado em modo anónimo.; Reproduzido noutra conta.; Testado com dados mínimos.

### Impacto no Utilizador e no Negócio
Impossibilita o ADMIN de atualizar os produtos já cadastrados.

### Workaround
Apagar e criar novo produto.

---

## 4. Evidências & Anexos

### Logs / Stack Trace / Resposta de API
_Sem logs anexados._

### Referências & Ficheiros
* _Sem anexos referenciados._