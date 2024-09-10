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

### [1.1 Contextualização](https://www.reclameaqui.com.br/santa-bagunca-buffet/2-festas-marcadas-para-o-mesmo-dia-e-horario_14438541/)



A organização de eventos é uma atividade multifacetada que envolve planejamento, coordenação e execução de vários tipos de eventos, como conferências, feiras, festas e casamentos. No cenário atual, caracterizado pela crescente digitalização e pela demanda por soluções mais eficazes, a utilização de ferramentas tecnológicas avançadas tornou-se essencial para atender às necessidades dos organizadores de eventos. Essas ferramentas ajudam a evitar problemas como a marcação de eventos diferentes no mesmo local e data.

Um exemplo de como a falta de um sistema eficiente pode causar transtornos é o incidente ocorrido no Buffet Santa Bagunça em São Paulo no dia 08/08/2015. Neste caso, a falta de uma ferramenta adequada resultou na marcação de duas festas no mesmo dia e local, levando a uma série de problemas e frustrações para os envolvidos. Esse tipo de situação evidencia a importância de um sistema de gerenciamento de eventos para garantir que não haja conflitos de agendamento e para melhorar a coordenação e comunicação entre todas as partes envolvidas.


### 1.2 Problema

O BOOM Festas estava enfrentando sérios problemas de desorganização devido ao uso exclusivo do WhatsApp para administrar todos os aspectos do buffet. Confiar apenas em um aplicativo de mensagens para gerenciar a comunicação, os pedidos, a organização dos eventos e as finanças resultava em várias complicações. Sem um sistema estruturado, muitas tarefas eram feitas repetidamente, e detalhes importantes frequentemente precisavam ser confirmados várias vezes. Isso causava atrasos, pois a dificuldade em acessar informações rapidamente e a comunicação desorganizada levavam a respostas lentas e a uma coordenação ineficaz dos eventos. Além disso, havia o risco constante de perder informações importantes, já que mensagens essenciais podiam se perder em meio a uma grande quantidade de conversas. Diante desses desafios, ficou claro que era necessária uma solução tecnológica que centralizasse e organizasse todas as operações do buffet, automatizando os processos e proporcionando uma gestão mais eficiente e uma melhor experiência para os clientes.

Por isso, surgiu a necessidade de criar uma solução tecnológica que reunisse todas as operações do buffet em um único sistema. O objetivo é automatizar as tarefas, melhorar a eficiência e proporcionar uma experiência mais organizada tanto para a gestão do buffet quanto para os clientes._

### 1.3 Objetivo geral

O objetivo deste trabalho é desenvolver um sistema web para automatizar e integrar os processos de gestão de um buffet.

#### 1.3.1 Objetivos específicos

1.3.1.1 Automatizar Processos Administrativos 

- Intuito de facilitar o controle de reserva e agendamentos de eventos. 

1.3.1.2 Gerenciar Cardápios

- Permitir a criação e customização de cardápios de acordo com o evento.

1.3.1.3 Agendar Eventos 

- Oferecer um calendário integrado para gerenciar datas de eventos, reuniões com clientes e outras obrigações. 

1.3.1.4 Gerenciar Estoque

- Gerenciar pedidos de fornecedores e entrada de mercadorias. 

### 1.4 Justificativas

A tarefa de criar um buffet costuma ser um grande desafio e com a crescente demanda por experiências personalizadas e de alta qualidade, a eficiência operacional tornou-se um diferencial competitivo crucial. Foi com base nessas necessidades que desenvolvemos um programa específico para buffets, embora já existam soluções no mercado buscamos criar uma alternativa que atenda completamente às necessidades especificas de cada tipo de evento. 

Este programa foi desenvolvido com foco especial em quatro pilares: 

- Otimização de Processo  

- Centralização de Informação  

- Acompanhamento em Tempo Real 

- Personalização e Flexibilidade 

Com esses focos, buscamos não apenas criar uma ferramenta, mas oferecer uma solução que atenda de forma completa e diferenciada às necessidades dos buffets, permitindo que eles se destaquem em um mercado altamente competitivo.

## 2. Participantes do processo

Os principais participantes do processo de um evento incluem os clientes, que contratam a empresa, e os terceirizados, como consultores de eventos, responsáveis por entender as necessidades e planejar; a equipe que cuida da montagem, desmontagem; a equipe de catering, que providencia comida e bebida; e os gerentes de eventos, que supervisionam todo o processo para garantir que tudo ocorra conforme o planejado.

## 3. Modelagem do processo de negócio

### 3.1. Análise da situação atual

Atualmente, a gestão de buffets é realizada de forma fragmentada e manual, utilizando planilhas para controle de estoque e finanças, comunicação por e-mail ou telefone para organizar eventos, e agendas físicas ou digitais para gerenciamento de datas. Contratos e pagamentos são processados separadamente, muitas vezes sem integração entre as etapas, o que pode gerar inconsistências e erros. A coleta de feedback é informal e descentralizada, limitando a capacidade de análise e melhoria contínua. O sistema proposto visa unificar e automatizar esses processos, oferecendo uma solução centralizada para uma gestão mais eficiente e organizada.

### 3.2. Descrição geral da proposta de solução

A proposta para o desenvolvimento do site "Athenas Buffet" tem como objetivo criar uma solução web abrangente que integre e otimize a gestão dos diversos aspectos envolvidos na operação de um buffet. A plataforma será desenhada para oferecer uma abordagem integrada, facilitando a administração e organização dos eventos com foco na automação, centralização de informações e análise de dados. Entre as estratégias principais estão a Automação de Processos para áreas como reservas, agendamentos, contratos e orçamentos, e a Centralização de Informações, que consolidará dados de clientes, eventos, finanças e inventário em um único sistema. Além disso, será implementado um Calendário Organizado para gerenciar datas de eventos, reuniões e outras obrigações, evitando conflitos de agendamento.

Outro aspecto importante da proposta é o Acompanhamento e Análise de Desempenho. A plataforma permitirá a geração de relatórios financeiros e operacionais detalhados, o que facilitará a análise contínua do desempenho do buffet e auxiliará na tomada de decisões estratégicas. A Flexibilidade e Personalização também são componentes essenciais, permitindo que a solução seja adaptada às necessidades específicas de cada evento, o que pode diferenciar o buffet em um mercado competitivo. Essa abordagem integrada busca não apenas otimizar as operações internas, mas também melhorar a experiência dos clientes.

No entanto, é fundamental reconhecer alguns limites do sistema proposto. A complexidade na customização pode se tornar um desafio, especialmente para buffets com necessidades muito específicas. Isso pode exigir desenvolvimentos adicionais, impactando negativamente prazos e custos. Além disso, a curva de aprendizado para novos usuários, mesmo com uma interface intuitiva, pode demandar tempo e recursos para treinamento, representando um desafio inicial para a equipe. Esses fatores precisam ser considerados cuidadosamente para garantir uma transição suave e eficiente para o novo sistema.

As oportunidades de melhoria para mitigar esses desafios incluem a implementação de sistemas de automação mais avançados, que podem reduzir ainda mais o risco de erros e aumentar a eficiência operacional. A integração de dados também pode ser aprimorada, consolidando todas as informações em um único sistema para proporcionar uma visão mais completa e detalhada das operações. Além disso, o calendário de eventos pode ser otimizado com funcionalidades adicionais para evitar conflitos de agendamento e melhorar a coordenação. Finalmente, o desenvolvimento de relatórios de desempenho mais detalhados e frequentes pode ajudar na análise contínua das operações, permitindo ajustes estratégicos mais rápidos e eficientes, enquanto personalizações adicionais nos serviços oferecidos podem diferenciar ainda mais o buffet no mercado.







### 3.3. Modelagem dos processos

[PROCESSO 1 - Seleção do Menu](processo-1-nome-do-processo.md "Detalhamento do Processo 1.")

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






