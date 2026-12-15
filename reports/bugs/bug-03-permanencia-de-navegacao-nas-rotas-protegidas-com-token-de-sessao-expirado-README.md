# [BUG-03] Permanência de navegação nas rotas protegidas com token de sessão expirado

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
A interface permite que o utilizador continue a navegar pelas páginas protegidas com o token expirado, falhando apenas quando uma operação tenta comunicar com a API autenticada (ou sem terminar a sessão proativamente no frontend).

### Comportamento Esperado
Ao detetar que o token de sessão expirou (na verificação de rota no cliente ou perante uma resposta `401 Unauthorized` da API), a aplicação deve invalidar a sessão local, limpar o token armazenado e redirecionar automaticamente o utilizador para `/login`.

### Oráculo (Porque é que isto é um bug?)
[Padrões / Normas] Não cumpre normas técnicas, regulamentares ou padrões de plataforma.

---

## 2. Passos para Reproduzir

* **Pré-condições:** Utilizador autenticado como administrador (`administrador: "true"`) na aplicação web (`https://front.serverest.dev`), decurso do tempo de validade do token de sessão (ou utilização de um token expirado armazenado no browser).
* **Taxa de Reprodução:** Sempre (100% — 5/5 tentativas)

1. Iniciar sessão como administrador em `/login`.
2. Aguardar até que o token de sessão expire.
3. Navegar entre as páginas protegidas da área administrativa (ex.: `/admin/home`, `/admin/cadastrarprodutos`, `/admin/listarprodutos`) ou recarregar a página.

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
* **Ambiente público partilhado:** `(`https://front.serverest.dev` / `https://serverest.dev`).`
* Sugestão de melhoria: implementar validação de expiração (`exp`) do token JWT nas guardas de rota e um interceptor HTTP para tratar respostas `401` com logout automático.