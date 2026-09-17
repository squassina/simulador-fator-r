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

### Situação atual

Utiliza os valores informados pelo usuário para calcular o Fator R atual
e indicar o enquadramento estimado conforme o percentual de 28%.

### Anexo V

Considera:

- pró-labore equivalente a **1 salário mínimo por mês**;
- cálculo do DAS pelo Anexo V;
- INSS e IRRF estimados sobre o pró-labore;
- valor residual após tributos e pró-labore.

### Anexo III

Considera:

- Fator R fixado em **28%**;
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
Fator R = 28%
```

e calcula automaticamente o valor anual necessário de folha/pró-labore:

``` text
Folha necessária = Receita Bruta 12m × 28%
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
