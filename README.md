# Escalas Haptus · escalas.haptuscontabilidade.com.br

Site público da Haptus Assessoria Contábil sobre a nova jornada de trabalho (EC 141/2026).

- `index.html` e `analise.html` (`https://escalas.haptuscontabilidade.com.br` e `https://escalas.haptuscontabilidade.com.br/analise`): a mesma página para todos os
  clientes. O cliente anexa o relatório do quadro de horários ou a ficha de registro e vê a situação da empresa, a
  jornada de cada grupo com a conta das horas por dia e por semana, as opções novas e um simulador de horário.
- `empresa.html`: análise da empresa do cliente, que vem **dentro do link** enviado pela Haptus
  (`https://escalas.haptuscontabilidade.com.br/empresa.html#d=...`). Tudo depois do `#` fica no aparelho de quem abre: o navegador não
  envia essa parte ao servidor. **Este repositório não tem nenhum dado de cliente.**
- A leitura do relatório é feita no próprio aparelho e só o número do CNPJ sai dele (consulta pública da
  atividade). A análise fica guardada só no aparelho de quem enviou.
- `ferramentas.html`: calculadora antiga (teste de escala, equipe, custos, comissões, checklist e dúvidas), sem link
  no site.
- `ia.js` (quando existe): assistente da página de análise, que conversa por uma ponte da Haptus (a chave da API
  não fica neste repositório).
- App instalável (manifest.webmanifest, sw.js e icons/), funciona sem internet depois da primeira visita.

Os arquivos são gerados pelo repositório interno da Haptus (`ferramenta/build_site.py`). Não edite à mão:
a próxima atualização substitui tudo.

## Publicação

- GitHub Pages: Settings > Pages > Build and deployment > Deploy from a branch > `main` / `(root)`.
- Domínio: `escalas.haptuscontabilidade.com.br` (arquivo `CNAME`). Depois que o certificado sair, marcar **Enforce HTTPS**.
- DNS (registro.br): registro **CNAME** `escalas` apontando para `rh2-ship-it.github.io`.
