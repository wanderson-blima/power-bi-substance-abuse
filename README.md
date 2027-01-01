<a href="https://wanderson-blima.github.io/power-bi-substance-abuse/"><img src="docs/cartao.jpg" alt="O relatório que fugiu do padrão, vencedor da categoria Out of the Box Thinker do Power BI Challenge 23."></a>

# Relatório premiado no Power BI Challenge 23

**[Abrir a página](https://wanderson-blima.github.io/power-bi-substance-abuse/)** para mexer no relatório sem conta nem login, com uma visita guiada pelo que muda em cada escolha.

Vencedor da categoria **Out of the Box Thinker** do desafio 23 da Enterprise DNA, que teve 154 relatórios inscritos. A categoria premia quem foge do padrão.

O tema era saúde e abuso de substâncias, com dados de 479 pacientes. Os jurados destacaram o visual em preto e branco e a formatação que muda conforme a escolha de quem usa o relatório.

## O que muda com a escolha

<p><a href="https://wanderson-blima.github.io/power-bi-substance-abuse/"><picture>
  <source media="(max-width: 700px)" srcset="imagens/visita-celular.gif">
  <img src="imagens/visita.gif" alt="O relatório em quatro momentos: tudo da mesma cor, cor no maior e no menor valor, cor só no que passa da média e outros eixos no gráfico principal.">
</picture></a></p>

O botão no alto do painel decide o que ganha cor: o maior e o menor valor, só o que passa da média, ou nada. Nos gráficos principais, quem usa também escolhe o que vai em cada eixo.

## Como foi feito

- **Exploração em Python:** antes de desenhar, usei pandas e seaborn para descobrir quais análises valiam a pena. Está no [notebook](analise-exploratoria.ipynb).
- **Desenho no Figma:** visual limpo, para o gráfico aparecer mais que a moldura.
- **Eixos à escolha:** com parâmetros de campos, a pessoa troca o que vê em cada eixo.
- **Destaque à escolha:** medidas em DAX mudam as cores para mostrar máximos e mínimos ou só o que está acima da média.
- **Mais detalhe:** tooltips personalizados aprofundam a análise de acordo com o contexto.

## Certificado

<img src="imagens/certificado-challenge-23.jpg" width="560" alt="Certificado do desafio, categoria Out of the Box Thinker">
