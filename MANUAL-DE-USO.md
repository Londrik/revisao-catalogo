# Manual de Uso — Site de Revisão do Catálogo

**Link do site:** `https://londrik.github.io/revisao-catalogo/`  
**Objetivo:** permitir que a equipe confira fotos, códigos, descrições, gramaturas e preços dos produtos do catálogo (**Empório Lysipo** e **Brassol Atacado**) de forma colaborativa, salvando tudo direto na planilha Google.

---

## 1. Primeiros passos (obrigatório)

1. **Abra o link** no computador ou celular.
2. Aguarde ~2 segundos até aparecer no topo: **`Sincronizado (XX na planilha)`** — isso garante que você está vendo o que outras pessoas já revisaram.
3. **Digite seu nome** na caixa **`Seu nome (obrigatório)`** no canto superior esquerdo (ex.: `Luan`, `Emerson`).
   - O navegador guarda seu nome automaticamente para os próximos acessos.
   - Sem nome preenchido, o site não envia para a planilha.

---

## 2. Como revisar cada cartão de produto

Cada cartão mostra: **foto** (clique na imagem para ampliar em tela cheia), **nome**, **código Sankhya** (`Cód. ...`), **etiqueta de situação**, **gramatura**, **preço** e **descrição atual**.

### Caso A — Está tudo certo
- Marque **`✅ Tudo certo`**.
- Se o seu nome já estiver preenchido, o item **salva automaticamente na planilha na mesma hora** e sai da lista de pendentes (indo para *"já respondidos"*).
- Errou o clique? Clique em **`Desfazer`** na faixa verde que aparece embaixo (dura 5 segundos) ou use **`Mostrar também os já respondidos`**.

### Caso B — Produto duplicado ou não vai entrar na loja
- Marque **`♻️ Produto duplicado`** ou **`🚫 Produto errado / não existe mais`**.
- Assim como o *Tudo certo*, o item **salva automaticamente na planilha** (se seu nome estiver preenchido) e sai da lista de pendentes.

### Caso C — Algo está errado ou faltando
Você pode marcar os checkboxes e/ou preencher direto os 3 campos do cartão:

| Campo / Opção | Quando usar |
| :--- | :--- |
| **`🖼️ Foto errada`** | A imagem não corresponde ao produto ou à embalagem certa. |
| **`📝 Descrição errada`** | A descrição está errada, incompleta ou se refere à caixa/display em vez da unidade. |
| **`💲 Preço errado`** | O preço mostrado (ex.: `R$ 49,90` provisório) precisa ser corrigido. |
| **`⚖️ Gramatura errada`** | O peso/volume no nome ou na foto não bate. |
| **`📷 Tenho a foto`** | Aparece em itens *"Sem foto"* quando você tem a imagem para enviar. |
| **`Cód. do produto`** | Já vem preenchido quando existe no catálogo; edite se o código Sankhya estiver faltando ou errado. |
| **`Descrição`** | Escreva ou cole a descrição correta do produto para ir para a loja. |
| **`Link da foto`** | **Já vem pré-preenchido** com o link da imagem quando o produto já tem foto (com botão `abrir ↗`). Se quiser trocar ou adicionar foto, cole aqui o link do Google Drive ou link direto da imagem. |
| **Caixa de observação** | Aparece quando você marca algum erro — use para recados rápidos (ex.: *"Só Brassol Atacado"*, *"Preço certo: R$ 18,90"*). |

> **Importante:** depois de preencher campos de texto ou checkboxes de erro, clique no botão azul **`Salvar e enviar`** no topo para gravar tudo na planilha. Você pode clicar quantas vezes quiser — o sistema **atualiza** suas respostas sem duplicar linhas.

---

## 3. Cartões de "Foto sem produto no catálogo"

Para fotos que existem no acervo mas não estavam ligadas a nenhum produto:
- **`Produto já existe (falta atribuir a foto)`** — informe o nome ou código do produto no campo de texto.
- **`É produto novo (cadastrar)`** — escreva nome e preço do produto novo.
- **`Ignorar esta foto`** — foto repetida, antiga ou fora de linha.

---

## 4. Barra superior: filtros, busca e botões

| Controle | O que faz |
| :--- | :--- |
| **`Buscar produto ou código…`** | Filtra em tempo real por **nome**, **código Sankhya** ou **descrição**. |
| **Seletor de setor** | Mostra apenas um setor específico (ex.: *Batatas congeladas*, *Cafés*, *Massas*). |
| **Ordenação** | Agrupar por setor, Ordem alfabética, Código do produto ou Maior preço primeiro. |
| **`esconder já respondidos`** | Oculta itens que você (ou outra pessoa) já respondeu, deixando só o que falta tocar. |
| **`Mostrar também os já respondidos (N)`** | Exibe os itens já conferidos (`Foto conferida`, `Tudo certo`, `Duplicado`, `Não existe mais`), mostrando quem revisou (ex.: *Tudo certo (por Luan)*). |
| **Botões coloridos (chips)** | Filtram por situação: `Todos`, `Sem foto`, `Foto provável`, `Gramatura diferente`, `Foto sem produto`. |
| **`Salvar e enviar`** | Envia todas as suas alterações locais para a planilha Google e ressincroniza a tela. |
| **`Baixar CSV`** | Baixa uma cópia das suas respostas em arquivo `.csv` (backup offline / plano B). |

---

## 5. Como funciona o salvamento e a sincronização

1. **No aparelho (`localStorage`):** cada clique ou texto digitado fica salvo imediatamente no navegador — se fechar a aba por acidente, nada se perde.
2. **Na planilha Google (em tempo real / sob demanda):**
   - Marcar **`Tudo certo`**, **`Produto duplicado`** ou **`Produto errado / não existe mais`** com seu nome preenchido **envia na hora** para a planilha.
   - Alterações de texto/campos/erros são enviadas ao clicar em **`Salvar e enviar`**.
   - Reenviar **nunca duplica**: a planilha identifica a linha por `revisor + id` e atualiza no lugar.
3. **Visível para toda a equipe:** sempre que qualquer pessoa abre ou recarrega o site, ele lê a planilha automaticamente e já mostra o que os outros revisaram.

---

## 6. Para o administrador (como publicar atualizações do site)

Os arquivos ficam em `/home/henry/emporio-orquestra/revisao-site/`:
- **Template:** `/home/henry/emporio-orquestra/lotes/template.html`
- **Planilha / Apps Script:** `/home/henry/emporio-orquestra/revisao-site/apps-script-proj/Code.gs`
- **Publicar no GitHub Pages:**
  ```bash
  cd /home/henry/emporio-orquestra/revisao-site
  git add index.html apps-script.gs MANUAL-DE-USO.md
  git commit -m "feat: atualizacao do site de revisao do catalogo"
  git push origin feat/revisao-catalogo:main
  ```
  Em 1 a 2 minutos, o endereço `https://londrik.github.io/revisao-catalogo/` já fica atualizado.
