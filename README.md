# Simulador Fator R --- Simples Nacional

Simulador web para comparar, nas visões mensal e anual, os cenários dos
**Anexos III e V do Simples Nacional**, considerando o impacto do Fator
R, pró-labore, DAS, INSS e IRRF.

## Funcionalidades

- Cálculo do **Fator R atual** com base nos últimos 12 meses.
- Comparação entre:
  - situação atual;
  - cenário **Anexo V**;
  - cenário **Anexo III com Fator R de 28%**.
- Cálculo do DAS anual para os Anexos III e V.
- Cálculo estimado de INSS sobre pró-labore.
- Cálculo estimado de IRRF.
- Tabelas de **2026 e 2027**, com a CBS e o IBS incluídos no DAS.
- Comparação entre pagar CBS e IBS **dentro ou fora do DAS** em 2027.
- Cenário Anexo V utilizando **1 salário mínimo de pró-labore**.
- Cenário Anexo III calculando automaticamente o pró-labore necessário
    para atingir **28% de Fator R**.
- Comparação do valor residual após tributos e pró-labore.
- Cálculo do valor residual somado ao pró-labore.
- Formatação de valores em reais (BRL).
- Validação dos campos de entrada.
- Uso da tecla **Enter** para executar o cálculo.
- Interface responsiva para desktop e dispositivos móveis.
- HTML semântico e recursos de acessibilidade.
- Configuração centralizada dos parâmetros fiscais no JavaScript.

## Como utilizar

Informe:

1. **Receita Bruta dos últimos 12 meses**
2. **Folha/pró-labore dos últimos 12 meses**

Em seguida, clique em **Calcular comparação**.

O simulador apresenta três referências:

Quando a receita não cobre os tributos e o pró-labore, o valor residual fica
negativo: é o que falta para fechar a conta.

### Situação atual

Utiliza os valores informados pelo usuário para calcular o Fator R atual
e indicar o enquadramento estimado conforme o percentual de 28%.

### Anexo V

Considera:

- pró-labore equivalente a **1 salário mínimo por mês**;
- cálculo do DAS pelo Anexo V;
- INSS e IRRF estimados sobre o pró-labore;
- valor residual após tributos e pró-labore.

Com receita de até cerca de R$ 69 mil (2026) ou R$ 75 mil (2027) em 12 meses, 1 salário
mínimo já chega a 28% de Fator R. Nesse caso o simulador diz que o cenário não se
aplica e não o compara.

### Anexo III

Considera:

- Fator R de **28%**, com pró-labore nunca abaixo de 1 salário mínimo por mês;
- cálculo automático do pró-labore/folha anual necessário para atingir
    esse percentual;
- cálculo do DAS pelo Anexo III;
- INSS e IRRF estimados;
- valor residual após tributos e pró-labore.

## Conceito do Fator R

De forma simplificada, o Fator R é calculado pela relação entre a folha
de salários/pró-labore e a receita bruta acumulada nos últimos 12 meses:

``` text
Fator R = Folha dos últimos 12 meses / Receita Bruta dos últimos 12 meses
```

No simulador, o cenário do Anexo III considera:

``` text
Fator R = 28% (ou mais, se 1 salário mínimo por mês já passar disso)
```

e calcula automaticamente o valor anual necessário de folha/pró-labore:

``` text
Folha necessária = o maior entre Receita Bruta 12m × 28% e 12 salários mínimos
```

## Importante

Este projeto é um **simulador educacional e de planejamento**, não uma
ferramenta oficial da Receita Federal.

Os resultados são estimativas e **não substituem a apuração contábil ou
tributária realizada por profissional habilitado**.

Em especial:

- o cálculo do Fator R depende das regras aplicáveis à atividade e dos
    valores que efetivamente compõem a folha para essa finalidade;
- o valor residual apresentado pelo simulador não deve ser
    interpretado automaticamente como **lucro contábil**;
- a possibilidade de distribuição de lucros e eventual isenção de IRPF
    depende da forma de apuração, escrituração contábil e legislação
    vigente;
- INSS e IRRF sobre pró-labore possuem regras próprias e podem
    depender de outras informações do contribuinte;
- alterações na legislação podem tornar os parâmetros utilizados pelo
    simulador desatualizados.

**Antes de tomar uma decisão tributária ou alterar o pró-labore, valide
os resultados com seu contador ou outro profissional tributário.**

## Parâmetros fiscais

Os parâmetros sujeitos a alterações anuais foram concentrados no objeto
de configuração do JavaScript.

Entre eles estão:

- salário mínimo;
- teto do INSS;
- alíquota utilizada no cálculo simplificado do INSS;
- percentual do Fator R;
- tabelas dos Anexos III e V;
- faixas e parâmetros utilizados para o IRRF.

Isso permite atualizar os valores de um novo ano sem precisar alterar
toda a lógica da aplicação.

> **Atenção:** os parâmetros devem ser conferidos e atualizados conforme
> a legislação vigente antes de utilizar o simulador para planejamento
> tributário real.

O simulador tem tabelas de **2026** e de **2027** e abre no ano do calendário.
Receita acima de R$ 4,8 milhões em 12 meses é recusada, porque passa do limite
do Simples Nacional.

## O que muda em 2027

Conferido em 30/12/2026.

| Item | 2026 | 2027 |
|---|---|---|
| Total do DAS até R$ 3,6 milhões | tabela atual | igual |
| Alíquota da 6ª faixa | III 33%, V 30,5% | III 32,9%, V 30,4% |
| Dentro do DAS | PIS e Cofins | CBS e IBS no lugar deles |
| Salário mínimo | R$ 1.621 | [R$ 1.743](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13219.htm) |
| Teto do INSS | R$ 8.475,55 | sai em janeiro; o simulador usa o de 2026 |
| Tabela do IRRF | atual | sem mudança |
| Janela do Fator R | 12 meses até o mês anterior | [termina um mês antes](https://www.contabilizei.com.br/reforma-tributaria/artigo/fator-r-na-reforma-tributaria/) |

- **Partilha do DAS:** as partes da CBS e do IBS vêm das tabelas de 2027 e 2028
  ([fonte](https://mentorfiscal.com.br/tabelas-simples-nacional-2027-2028/),
  [conferência](https://cotejofiscal.com.br/tabelas-simples-nacional-2027-2028)).
- **Início em 1º de março de 2027:** vem de uma
  [decisão do STF](https://informativos.cesarcostaadv.com.br/stf-homologa-adiamento-cbs-ibs-marco-2027/)
  que ainda depende do plenário. Até o fim de fevereiro valem PIS e Cofins. O
  total do DAS até R$ 3,6 milhões não muda por isso.
- **CBS e IBS por fora:** a empresa pode pagar os dois
  [pelo regime regular](https://www.barbieriadvogados.com/regime-regular-ibs-cbs-simples-nacional/).
  O simulador compara os dois caminhos com o mesmo preço final para o cliente,
  usando CBS de 10,4% ([referência de 10,5%](https://www12.senado.leg.br/noticias/materias/2026/12/09/senado-fixa-em-10-5-a-aliquota-de-referencia-da-cbs-novo-tributo-para-2027)
  menos 0,1 ponto) e IBS de 0,1%.

### O que não está na conta

- Acima de R$ 3,6 milhões, o ISS e, em 2027, o IBS são pagos fora do DAS.
- Na comparação por fora, o ISS não é descontado da base da CBS e do IBS. O
  valor por fora fica um pouco acima do real.
- O IR de 10% na fonte sobre lucros acima de R$ 50 mil por mês (Lei 15.270/2025).

As tabelas e a janela do Fator R foram lidas em sites especializados, não no
texto da lei. Confira com o contador antes de usar.

## Testes

``` bash
node --test
```

Os testes leem o próprio `index.html` e conferem DAS, INSS, IRRF, Fator R, os
três cenários e a CBS e o IBS de 2027. Eles não dizem se as tabelas ainda valem: isso exige conferir a
fonte oficial.

## Privacidade

A aplicação foi projetada para realizar os cálculos **no navegador**.

Os valores informados não precisam ser enviados para um servidor para
que os cálculos sejam realizados.

Mesmo assim, ao utilizar uma versão publicada em um serviço de
hospedagem, consulte as políticas de privacidade e configuração desse
serviço.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- GitHub Pages

Não são necessárias:

- bibliotecas JavaScript;
- frameworks;
- banco de dados;
- backend;
- instalação de servidor.

Sugestões, correções e melhorias são bem-vindas.

Ao propor alterações nos parâmetros fiscais, procure incluir a fonte
legal correspondente e a data de vigência.

## Licença

Este projeto é distribuído sob a **GNU AFFERO GENERAL PUBLIC LICENSE Version 3 (AGPL-3.0)**.

**Nota:** este simulador tem finalidade informativa. A legislação
tributária brasileira pode sofrer alterações e deve ser sempre
verificada na fonte oficial antes da utilização para decisões
financeiras ou tributárias.
