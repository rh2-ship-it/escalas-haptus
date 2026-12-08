# Escalas Haptus · escalas.haptus.com.br

Site público da Haptus Assessoria Contábil sobre as escalas após o fim da 6x1 (EC 141/2026).

- `index.html`: calculadora (teste de escala, cálculo de equipe, custos, comissões, checklist e dúvidas).
- `empresa.html`: análise da empresa do cliente, que vem **dentro do link** enviado pela Haptus
  (`https://escalas.haptus.com.br/empresa.html#d=...`). Tudo depois do `#` fica no aparelho de quem abre: o navegador não
  envia essa parte ao servidor. **Este repositório não tem nenhum dado de cliente.**
- App instalável (manifest.webmanifest, sw.js e icons/), funciona sem internet depois da primeira visita.

Os arquivos são gerados pelo repositório interno da Haptus (`ferramenta/build_site.py`). Não edite à mão:
a próxima atualização substitui tudo.

## Publicação

- GitHub Pages: Settings > Pages > Build and deployment > Deploy from a branch > `main` / `(root)`.
- Domínio: `escalas.haptus.com.br` (arquivo `CNAME`). Depois que o certificado sair, marcar **Enforce HTTPS**.
- DNS (registro.br): registro **CNAME** `escalas` apontando para `rh2-ship-it.github.io`.
