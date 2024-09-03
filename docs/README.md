# Atenas Buffet


**Rayssa Pierre da Silva Ramiro, rayssa.pierre@sga.pucminas.br**

**Lorena Aparecida de Paula Pereira,
lappereira@sga.pucminas.br**

**Débora Campos Sigaud, dcsigaud@sga.pucminas.br**

**Diogo Henrique Moreira da Silva, dhmsilva@sga.pucminas.br**

**Matheus Felipe Correa da Silva, matheusfelipecorreasilva@hotmail.com**

**Sofia Vasconcelos Moreira e Silva, sofiavasconcelosmsilva@gmail.com**

---

Professores:

** Prof. Aline Norberta de Brito **

** Prof. Eveline Alonso Veloso **

** Prof. Juliana Amaral Baroni de Carvalho **

---

_Curso de Engenharia de Software_

_Instituto de Informática e Ciências Exatas – Pontifícia Universidade Católica de Minas Gerais (PUC MINAS), Belo Horizonte – MG – Brasil_

---

_**Resumo**. Escrever aqui o resumo. O resumo deve contextualizar rapidamente o trabalho, descrever seu objetivo e, ao final, 
mostrar algum resultado relevante do trabalho (até 10 linhas)._

---


## 1. Introdução

A seguir, será apresentado o projeto do site 'Athenas Buffet', detalhando suas funcionalidades, design e recursos técnicos desenvolvidos para proporcionar uma experiência interativa e intuitiva aos usuários, refletindo a elegância e a sofisticação dos serviços oferecidos pelo buffet.

### 1.1 Contextualização

A organização de eventos é uma atividade multifacetada que envolve planejamento, coordenação e execução de vários tipos de eventos, como conferências, feiras, festas e casamentos. No cenário atual, caracterizado pela crescente digitalização e pela demanda por soluções mais eficazes, a utilização de ferramentas tecnológicas avançadas tornou-se essencial para atender às necessidades dos organizadores de eventos. Essas ferramentas ajudam a evitar problemas como a marcação de eventos diferentes no mesmo local e data.

Um exemplo de como a falta de um sistema eficiente pode causar transtornos é o incidente ocorrido no Buffet Santa Bagunça em São Paulo no dia 08/08/2015. Neste caso, a falta de uma ferramenta adequada resultou na marcação de duas festas no mesmo dia e local, levando a uma série de problemas e frustrações para os envolvidos. Esse tipo de situação evidencia a importância de um sistema de gerenciamento de eventos para garantir que não haja conflitos de agendamento e para melhorar a coordenação e comunicação entre todas as partes envolvidas.


### 1.2 Problema

Este trabalho trata da criação de um site para organizar melhor a gestão de um buffet, usando como exemplo o BOOM Festas. A dona do buffet tinha dificuldades para gerenciar tudo apenas pelo WhatsApp, o que acabou causando desorganização. A ausência de um sistema estruturado complicava a administração dos pedidos, a organização dos eventos, o controle das finanças e a comunicação com os clientes. Isso resultava em trabalho duplicado, atrasos e, às vezes, perda de informações importantes.

Por isso, surgiu a necessidade de criar uma solução tecnológica que reunisse todas as operações do buffet em um único sistema. O objetivo é automatizar as tarefas, melhorar a eficiência e proporcionar uma experiência mais organizada tanto para a gestão do buffet quanto para os clientes._

### 1.3 Objetivo geral

O objetivo deste trabalho é desenvolver um sistema web para automatizar e integrar os processos de gestão de um buffet, facilitando a administração de pedidos, organização de eventos, controle financeiro e comunicação com os clientes, visando aumentar a eficiência e reduzir a desorganização no gerenciamento manual.

#### 1.3.1 Objetivos específicos

1.3.1.1 Automatizar Processos Administrativos 

- Intuito de facilitar o controle de reserva e agendamentos de eventos. 
- Automatizar a emissão de contratos, orçamentos e gastos. 

1.3.1.2 Gerenciar Cardápios e Estoques 

- Permitir a criação e customização de cardápios de acordo com o evento.	- Gerenciar pedidos de fornecedores e entrada de mercadorias. 

1.3.1.3 Agendar e Organizar Eventos 

- Oferecer um calendário integrado para gerenciar datas de eventos, reuniões com clientes e outras obrigações. 

1.3.1.4 Análise de Desempenho e Relatórios 

- Gerar relatórios financeiros e operacionais. 

- Analisar a lucratividade por evento, cliente e tipo de serviço. _

### 1.4 Justificativas

A tarefa de criar um buffet costuma ser um grande desafio e com a crescente demanda por experiências personalizadas e de alta qualidade, a eficiência operacional tornou-se um diferencial competitivo crucial. Foi com base nessas necessidades que desenvolvemos um programa específico para buffets, embora já existam soluções no mercado buscamos criar uma alternativa que atenda completamente às necessidades especificas de cada tipo de evento. 

Este programa foi desenvolvido com foco especial em quatro pilares: 

- Otimização de Processo  

- Centralização de Informação  

- Acompanhamento em Tempo Real 

- Personalização e Flexibilidade 

Com esses focos, buscamos não apenas criar uma ferramenta, mas oferecer uma solução que atenda de forma completa e diferenciada às necessidades dos buffets, permitindo que eles se destaquem em um mercado altamente competitivo.

## 2. Participantes do processo

Os principais participantes do processo de um evento incluem os clientes, que contratam a empresa, e os terceirizados, como consultores de eventos, responsáveis por entender as necessidades e planejar; a equipe de logística, que cuida da montagem, desmontagem e logística; a equipe de catering, que providencia comida e bebida; e os gerentes de eventos, que supervisionam todo o processo para garantir que tudo ocorra conforme o planejado.

## 3. Modelagem do processo de negócio

### 3.1. Análise da situação atual

Atualmente, a gestão de buffets é realizada de forma fragmentada e manual, utilizando planilhas para controle de estoque e finanças, comunicação por e-mail ou telefone para organizar eventos, e agendas físicas ou digitais para gerenciamento de datas. Contratos e pagamentos são processados separadamente, muitas vezes sem integração entre as etapas, o que pode gerar inconsistências e erros. A coleta de feedback é informal e descentralizada, limitando a capacidade de análise e melhoria contínua. O sistema proposto visa unificar e automatizar esses processos, oferecendo uma solução centralizada para uma gestão mais eficiente e organizada.

### 3.2. Descrição geral da proposta de solução

_Apresente aqui uma descrição da sua proposta abordando seus limites e suas ligações com as estratégias e objetivos do negócio. Apresente aqui as oportunidades de melhorias._

A proposta para o desenvolvimento do site "Athenas Buffet" consiste em criar uma solução web abrangente que consolide e otimize a gestão dos diversos aspectos envolvidos na operação de um buffet. A plataforma será estruturada para oferecer uma abordagem integrada que facilita a administração e a organização dos eventos, com foco na automação, centralização e análise de dados.

As estratégias incluem a Automação de Processos em áreas administrativas como reservas, agendamentos, contratos e orçamentos, o que minimiza erros e aumenta a eficiência. A Centralização de Informações é fundamental para consolidar dados de clientes, eventos, finanças e inventário em um único sistema, proporcionando uma gestão mais eficiente e uma visão unificada das operações. Além disso, um Calendário Organizado é essencial para gerenciar datas de eventos, reuniões e outras obrigações, evitando conflitos de agendamento e melhorando a coordenação.

Outra estratégia é o Acompanhamento e Análise de Desempenho, que envolve a geração de relatórios financeiros e operacionais detalhados para permitir uma análise contínua do desempenho do buffet, auxiliando na tomada de decisões estratégicas. Por fim, a Flexibilidade e Personalização é crucial, permitindo que a solução seja adaptada às necessidades específicas de cada evento, o que pode diferenciar o buffet no mercado competitivo.

No entanto, é importante reconhecer alguns limites deste sistema. A complexidade na customização pode apresentar desafios, especialmente para buffets com necessidades muito específicas, exigindo desenvolvimentos adicionais que podem ter impactos negativos para os prazos e custos. Além disso, a curva de aprendizado para novos usuários, mesmo com uma interface intuitiva, pode demandar tempo e recursos para treinamento, o que pode representar um desafio inicial para a equipe.

As melhorias propostas incluem a implementação de **Sistemas de Automação** mais avançados para processos administrativos, como reservas e orçamentos, visando reduzir ainda mais o risco de erros e aumentar a eficiência operacional. Além disso, a **Integração de Dados** pode ser aprimorada, centralizando informações de clientes, eventos e finanças em um único sistema para facilitar a gestão e proporcionar uma visão mais completa das operações.

Outra melhoria é a otimização do **Calendário de Eventos**, implementando funcionalidades que evitem conflitos de agendamento e melhorem a coordenação entre as partes envolvidas. Por fim, o desenvolvimento de **Relatórios de Desempenho** mais detalhados e frequentes pode auxiliar na análise contínua das operações, permitindo ajustes estratégicos mais ágeis e eficientes, enquanto **Personalizações Adicionais** no serviço oferecido aos clientes podem diferenciar ainda mais o buffet no mercado.







### 3.3. Modelagem dos processos

[PROCESSO 1 - Nome do Processo](processo-1-nome-do-processo.md "Detalhamento do Processo 1.")

[PROCESSO 2 - Nome do Processo](processo-2-nome-do-processo.md "Detalhamento do Processo 2.")

[PROCESSO 3 - Nome do Processo](processo-3-nome-do-processo.md "Detalhamento do Processo 3.")

[PROCESSO 4 - Nome do Processo](processo-4-nome-do-processo.md "Detalhamento do Processo 4.")

## 4. Projeto da solução

_O documento a seguir apresenta o detalhamento do projeto da solução. São apresentadas duas seções que descrevem, respectivamente: modelo relacional e tecnologias._

[Projeto da solução](solution-design.md "Detalhamento do projeto da solução: modelo relacional e tecnologias.")


## 5. Indicadores de desempenho

_O documento a seguir apresenta os indicadores de desempenho dos processos._

[Indicadores de desempenho dos processos](performance-indicators.md)


## 6. Interface do sistema

_A sessão a seguir apresenta a descrição do produto de software desenvolvido._ 

[Documentação da interface do sistema](interface.md)

## 7. Conclusão

_Apresente aqui a conclusão do seu trabalho. Deve ser apresentada aqui uma discussão dos resultados obtidos no trabalho, local em que se verifica as observações pessoais de cada aluno. Essa seção poderá também apresentar sugestões de novas linhas de estudo._

# REFERÊNCIAS

_Como um projeto de software não requer revisão bibliográfica, a inclusão das referências não é obrigatória. No entanto, caso você deseje incluir referências relacionadas às tecnologias, padrões, ou metodologias que serão usadas no seu trabalho, relacione-as de acordo com a ABNT._

_Verifique no link abaixo como devem ser as referências no padrão ABNT:_

http://portal.pucminas.br/imagedb/documento/DOC_DSC_NOME_ARQUI20160217102425.pdf

**[1.1]** - _ELMASRI, Ramez; NAVATHE, Sham. **Sistemas de banco de dados**. 7. ed. São Paulo: Pearson, c2019. E-book. ISBN 9788543025001._

**[1.2]** - _COPPIN, Ben. **Inteligência artificial**. Rio de Janeiro, RJ: LTC, c2010. E-book. ISBN 978-85-216-2936-8._

**[1.3]** - _CORMEN, Thomas H. et al. **Algoritmos: teoria e prática**. Rio de Janeiro, RJ: Elsevier, Campus, c2012. xvi, 926 p. ISBN 9788535236996._

**[1.4]** - _SUTHERLAND, Jeffrey Victor. **Scrum: a arte de fazer o dobro do trabalho na metade do tempo**. 2. ed. rev. São Paulo, SP: Leya, 2016. 236, [4] p. ISBN 9788544104514._

**[1.5]** - _RUSSELL, Stuart J.; NORVIG, Peter. **Inteligência artificial**. Rio de Janeiro: Elsevier, c2013. xxi, 988 p. ISBN 9788535237016._

**[1.6]** - https://www.reclameaqui.com.br/santa-bagunca-buffet/2-festas-marcadas-para-o-mesmo-dia-e-horario_14438541/


# APÊNDICES


_Atualizar os links e adicionar novos links para que a estrutura do código esteja corretamente documentada._


## Apêndice A - Código fonte

[Código do front-end](../src/front) -- repositório do código do front-end

[Código do back-end](../src/back)  -- repositório do código do back-end


## Apêndice B - Apresentação final


[Slides da apresentação final](presentations/)


[Vídeo da apresentação final](video/)






