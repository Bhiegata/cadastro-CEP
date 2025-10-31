# Projeto: cadastro-CEP

Pequeno exercício Front-end para cadastro de endereço a partir de um formulário simples (HTML, CSS e JavaScript).

## Conteúdo do repositório

- `index.html` — página com o formulário de cadastro.
- `style.css` — estilos do projeto.
- `script.js` — scripts (atualizações via JS / integração com API se houver).

## Como abrir

1. Abra a pasta do projeto no seu sistema de arquivos.
2. Dê um duplo clique em `index.html` ou abra pelo terminal (PowerShell) com:

```powershell
start .\index.html
```

O arquivo será aberto no navegador padrão.

## Notas sobre CSS e problema comum

- Se você reparou que a margem do campo `estado` não estava sendo aplicada, verifique em `style.css` a regra `#estado { margin-bottom: ... }`.
- No estado atual do projeto, há uma regra com `margin-bottom: 1em !important;`. Se quiser mais espaço, altere para `margin-bottom: 3em;` ou `5em` e remova o `!important` quando não for necessário.
- Outra causa comum de regras CSS não serem aplicadas é um erro de sintaxe anterior no arquivo (por exemplo, `color:` sem valor). Caso isso ocorra, corrija a linha com problema para que o parser aplique as regras seguintes.

## Sugestões de melhoria

- Tornar `label` como bloco (`label { display: block; }`) para controle mais previsível do layout.
- Usar contêineres por par (ex.: `<div class="campo">`) para espaçamento consistente e responsivo.
- Adicionar media queries para melhorar o comportamento em telas pequenas.

## Testes rápidos

- Altere `#estado` em `style.css` e atualize a página no navegador para ver o efeito imediatamente.
- Para depurar CSS, abra as Ferramentas de Desenvolvedor do navegador (F12) e inspecione o elemento `input#estado` para checar regras aplicadas e se alguma está sobrescrevendo a margem.

## Contato / Próximos passos

Se quiser, eu posso:
- Aplicar o aumento da margem (`3em`/`5em`) agora.
- Converter os `label` para `display: block` e ajustar o layout para ser mais responsivo.

---
Arquivo gerado automaticamente para explicar o projeto e facilitar testes rápidos.
