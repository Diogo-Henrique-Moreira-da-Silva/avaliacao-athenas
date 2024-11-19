### 3.3.4 Processo 4 – Feedback Pós-Eventos

![Seleção de Garçom](https://github.com/user-attachments/assets/da784491-444b-4103-9cfd-de7dd6b4300b)


### Descrição Geral
O processo de feedback pós-evento é uma etapa essencial para coletar informações sobre a satisfação dos clientes após a realização de um evento. Ele é realizado pelo gerente do buffet e tem como objetivo avaliar o desempenho dos serviços prestados e identificar possíveis áreas de melhoria, com base nas respostas fornecidas pelos clientes.


**Preencher feedback**

| **Campo**              | **Tipo**       | **Restrições**                        | **Valor default** |
| ---------------------- | -------------- | ------------------------------------- | ----------------- |
| Nome Completo          | Caixa de Texto | Obrigatório                           | -                 |
| E-mail                 | Caixa de Texto | Obrigatório                           | -                 |
| Serviço de Garçom      | Número         | De 0 a 5                              | -                 |
| Organização            | Número         | De 0 a 5                              | -                 |
| Receptividade da Equipe| Número         | De 0 a 5                              | -                 |
| Qualidade dos Pratos   | Número         | De 0 a 5                              | -                 |
| Comentários            | Área de Texto  |                                       | -                 |

| **Comandos**      | **Destino**                    | **Tipo** |
| ----------------- | ------------------------------ | -------- |
| Enviar formulário | Atividade "Responder"          | default  |

**Visualizar o feedback**

| **Campo**             | **Tipo**        | **Restrições**                        | **Valor default** |
| ---------------       | --------------  | ------------------------------------- | ----------------- |
| Nome do Cliente       | Não Editavel    |                                       | -                 |
| E-mail                | Não Editavel    |                                       | -                 |

| **Comandos**      | **Destino**                    | **Tipo** |
| ----------------- | ------------------------------ | -------- |
| Ver Mais          |                                | default  |


**Responder**


| **Campo**              | **Tipo**       | **Restrições**                        | **Valor default** |
| ---------------------  | -------------- | ------------------------------------- | ----------------- |
| Nome                   | Não Editavel   |                                       |                   | 
| E-mail                 | Não Editavel   |                                       | -                 |   
| Serviço de Garçom      | Não Editavel   |                                       | -                 |
| Organização            | Não Editavel   |                                       | -                 |
| Receptividade da Equipe| Não Editavel   |                                       | -                 |
| Qualidade dos Pratos   | Não Editavel   |                                       | -                 |
| Comentários            | Não Editavel   |                                       | -                 |
| Resposta               | Área de Texto  |                                       |                   | 

| **Comandos**      | **Destino**                    | **Tipo** |
| ----------------- | ------------------------------ | -------- |
| Enviar Resposta   |                                | default  |


**Visualizar a resposta**

| **Campo**              | **Tipo**       | **Restrições**                        | **Valor default** |
| ---------------------  | -------------- | ------------------------------------- | ----------------- |
| Nome                   | Não Editavel   |                                       |                   | 
| E-mail                 | Não Editavel   |                                       | -                 |   
| Serviço de Garçom      | Não Editavel   |                                       | -                 |
| Organização            | Não Editavel   |                                       | -                 |
| Receptividade da Equipe| Não Editavel   |                                       | -                 |
| Qualidade dos Pratos   | Não Editavel   |                                       | -                 |
| Comentários            | Não Editavel   |                                       | -                 |
| Resposta               | Não Editavel   |                                       |                   | 


