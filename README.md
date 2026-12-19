## Projeto Webcore

- Disciplina: Autoria Web
- Tema: Webcore.
- Finalidade: apresentar a estética Webcore, sua história, elementos visuais e atividades associadas.
- Integrantes e responsabilidades na versão original, conforme informado pelo grupo:

| Integrante | Arquivos                                                                        |
| ---------- | ------------------------------------------------------------------------------- |
| Rairon     | `index.html`, `script.js` e `style.css` — página inicial, JavaScript e estilos. |
| Rafael     | `historia.html` — página de história.                                           |
| Rodrigo    | `cultura.html` — página de cultura e atividades.                                |
| Linconl    | `elementos.html` — página de elementos visuais.                                 |

## Páginas e arquivos

- `index.html`: introdução e painel interativo.
- `historia.html`: contexto histórico; usa uma imagem com texto em volta.
- `elementos.html`: referências visuais do Webcore.
- `cultura.html`: atividades e exemplos organizados em cartões.
- `style.css`: estilos compartilhados pelas quatro páginas.
- `script.js`: interações do painel da página inicial.
- `images/`: imagens locais usadas no site.
- `explicacoes.md`: explicações individuais por integrante.
- `COMPARACAO.md`: conferência dos requisitos do enunciado nesta versão.

## Como abrir

Descompacte a pasta e abra `index.html` em um navegador. O menu de cada página leva às outras três. Os controles estão na página inicial, na seção “Experimente as cores”. O site não exige instalação de bibliotecas ou servidor.

## Onde os requisitos aparecem

- **Flexbox no menu:** `style.css`, seletor `.menu-principal`.
- **Flexbox em outro componente:** `style.css`, seletor `.cartoes-cultura`; os cartões estão em `cultura.html`.
- **Modelo de caixa:** `style.css`, regra universal `* { box-sizing: border-box; }`, além de bordas, margens e preenchimentos dos componentes.
- **Imagem com texto usando `float` e limpeza com `clear`:** `historia.html`, `figure.imagem-flutuante` e `section.limpar-flutuacao`; regras em `style.css`.
- **Posicionamento relativo e absoluto:** `index.html`, `.painel-interativo` e `.etiqueta-painel`; regras correspondentes em `style.css`.
- **Seletor por ID:** `#componente-interativo` em `style.css`; os controles também têm IDs usados pelo JavaScript.
- **Foco visível:** `style.css`, regra `:focus-visible`. Links, seletor e botões podem ser operados pelo teclado.

**Uso de IA:** Sim. Houve apoio de IA para comparar o site com o enunciado e preparar a documentação.
