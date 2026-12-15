# [BUG-01] Validação divergente ao submeter valor decimal no campo "Preço"

| Campo | Detalhe |
| :--- | :--- |
| **Severidade / Impacto** | **Baixo / Cosmético** |
| **Prioridade** | P4 - Baixa |
| **Taxa de Reprodução** | Sempre (100% — 5/5 tentativas) |
| **Versão / Build** | `Não especificada` |
| **SO & Browser / Dispositivo** | Windows / Chrome |
| **Ambiente & Perfil de Teste** | STG |

---

## 1. Resumo & Oráculo

### Comportamento Observado (Atual)
É exibida uma validação associada ao input numérico (em vez de uma mensagem de validação consistente/padronizada da aplicação).

### Comportamento Esperado
O comportamento e a mensagem de validação para valores decimais no campo **"Preço"** devem ser consistentes e previsíveis em relação às regras definidas para o campo e aos restantes erros do formulário.

### Oráculo (Porque é que isto é um bug?)
[Consistência com Produto] Viola a consistência com outras funcionalidades equivalentes no mesmo produto.

---

## 2. Passos para Reproduzir

* **Pré-condições:** Nenhuma pré-condição específica.
* **Taxa de Reprodução:** Sempre (100% — 5/5 tentativas)

1. Preencher os campos obrigatórios do produto com dados válidos.
2. Introduzir o valor decimal `25.50` no campo **"Preço"**.
3. Clicar no botão **"Cadastrar"**.

---

## 3. Investigação & Isolamento

### Notas de Isolamento & Análise
_Sem notas adicionais de isolamento._

### Impacto no Utilizador e no Negócio
De modo ao utilizador deixar de ver a modal obriga a fazer click na pagina.

### Workaround
Nenhum workaround identificado até ao momento.

---

## 4. Evidências & Anexos

### Logs / Stack Trace / Resposta de API
_Sem logs anexados._

### Referências & Ficheiros
* _Sem anexos referenciados._