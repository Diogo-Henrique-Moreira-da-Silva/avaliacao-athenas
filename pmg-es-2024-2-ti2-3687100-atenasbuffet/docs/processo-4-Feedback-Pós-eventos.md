### 3.3.4 Processo 4 – Feedback Pós-Eventos

![Feedback](https://github.com/user-attachments/assets/c868ae08-7f7f-474f-9b3c-f82547df898d)


### Descrição Geral
O processo de feedback pós-evento é uma etapa essencial para coletar informações sobre a satisfação dos clientes após a realização de um evento. Ele é realizado pelo gerente do buffet e tem como objetivo avaliar o desempenho dos serviços prestados e identificar possíveis áreas de melhoria, com base nas respostas fornecidas pelos clientes.

## Oportunidades de Melhoria

1. **Automatização Completa do Processo**:
   - **Problema atual**: O envio de formulários de feedback e o acompanhamento das respostas são manuais, o que pode aumentar o tempo de resposta e a carga de trabalho.
   - **Solução**: Automatizar o envio do formulário de feedback e o acompanhamento das respostas por meio de um sistema de CRM, garantindo maior eficiência e rapidez no processo.

2. **Notificações Automáticas**:
   - **Problema atual**: Caso o cliente não responda ao formulário, o acompanhamento manual pode ser demorado ou esquecido.
   - **Solução**: Implementar lembretes automáticos caso o cliente não responda ao formulário dentro de um período específico (ex.: 7 dias), aumentando a taxa de respostas.

3. **Integração com Redes Sociais ou Plataformas de Avaliação**:
   - **Problema atual**: O feedback recebido não é compartilhado externamente, perdendo oportunidades de marketing.
   - **Solução**: Permitir que o cliente compartilhe seu feedback em redes sociais ou plataformas de avaliação, promovendo a empresa e atraindo novos clientes.

4. **Personalização do Feedback**:
   - **Problema atual**: O formulário de feedback é genérico, o que pode diminuir a relevância das respostas.
   - **Solução**: Personalizar as perguntas de feedback de acordo com o tipo de evento, aumentando a relevância das respostas e gerando insights mais precisos para o buffet.

5. **Relatórios Automáticos**:
   - **Problema atual**: A análise dos feedbacks é manual e demorada, dificultando a visualização de tendências.
   - **Solução**: Implementar uma ferramenta de análise que consolide automaticamente as respostas em relatórios, facilitando a visualização de métricas de satisfação ao longo do tempo.

---

## Descrição das Propriedades das Atividades do Processo 4
#### Detalhamento das atividades
# Processo de Feedback Pós-Evento

### Atividade 1: Enviar formulário feedback
- **Responsável**: Gerente do Buffet
- **Descrição**: O gerente do buffet envia um formulário de feedback ao cliente logo após o término do evento.
- **Objetivo**: Coletar feedback do cliente sobre a qualidade dos serviços prestados.
- **Campos**:
  - **Destinatário**: E-mail do cliente para onde o formulário será enviado.
  - **Data de envio**: A data em que o formulário foi enviado.
  - **Hora de envio**: A hora exata em que o formulário foi disparado.
- **Comandos**:
  - **Enviar**: Envia o formulário para o cliente, desencadeando a próxima atividade (Receber formulário).

---

### Atividade 2: Receber formulário
- **Responsável**: Cliente
- **Descrição**: O cliente recebe o formulário de feedback enviado pelo gerente do buffet.
- **Objetivo**: Verificar se o cliente está disposto a preencher o formulário de feedback.
- **Campos**:
  - **Data de recebimento**: Data em que o formulário foi recebido pelo cliente.
  - **Hora de recebimento**: Hora em que o formulário foi recebido.
- **Comandos**:
  - **Confirmar recebimento**: Verifica se o cliente recebeu o formulário e segue para a próxima decisão (Responder feedback?).

---

### Atividade 3: Preencher e enviar formulário
- **Responsável**: Cliente
- **Descrição**: O cliente decide se preenche ou não o formulário de feedback. Se o cliente escolher preenchê-lo, ele será enviado ao gerente.
- **Objetivo**: Capturar a avaliação e opiniões do cliente sobre o evento.
- **Campos**:
  - **Nome do Cliente**: Nome do cliente que está preenchendo o formulário.
  - **Data de preenchimento**: Data em que o cliente está respondendo o formulário.
  - **Hora de preenchimento**: Hora em que o formulário foi preenchido.
  - **Avaliação**: Uma nota de 0 a 10 para o serviço prestado.
  - **Comentários**: Comentários adicionais sobre a experiência do cliente.
- **Comandos**:
  - **Enviar formulário**: Após preenchido, o cliente submete o formulário, enviando os dados ao gerente.

---

### Atividade 4: Responder
- **Responsável**: Gerente do Buffet
- **Descrição**: O gerente recebe e responde ao feedback do cliente.
- **Objetivo**: Agradecer o cliente pelo feedback e encerrar o processo.
- **Campos**:
  - **Data de resposta**: Data em que o gerente responde ao cliente.
  - **Hora de resposta**: Hora em que a resposta foi enviada.
  - **Agradecimento**: Mensagem de agradecimento personalizada enviada ao cliente, geralmente expressando gratidão pelo feedback.
- **Comandos**:
  - **Finalizar processo**: O gerente encerra o processo após responder ao feedback do cliente.

---





**Preencher feedback**

| **Campo**       | **Tipo**       | **Restrições**                        | **Valor default** |
| --------------- | -------------- | ------------------------------------- | ----------------- |
| Nome do Cliente | Caixa de Texto | Obrigatório                           | -                 |
| Data de preenchimento | Data       | -                                     | -                 |
| Hora de preenchimento | Hora       | -                                     | -                 |
| Avaliação      | Número         | De 0 a 10                             | -                 |
| Comentários    | Área de Texto  | Máximo 500 caracteres                 | -                 |

| **Comandos**    | **Destino**                    | **Tipo** |
| --------------- | ------------------------------ | -------- |
| Enviar formulário | Atividade "Responder"         | default  |

**Visualizar o feedback**

| **Campo**             | **Tipo**        | **Restrições**                        | **Valor default** |
| ---------------       | --------------  | ------------------------------------- | ----------------- |
| Nome do Cliente       | Caixa de Texto  | Não Editavel                          | -                 |
| Data de preenchimento | Data            | Não Editavel                          | -                 |
| Hora de preenchimento | Hora            | Não Editavel                          | -                 |
| Avaliação             | Número          | Não Editavel                          | -                 |
| Comentários           | Área de Texto   | Não Editavel                          | -                 |


**Responder**

| **Campo**        | **Tipo**       | **Restrições**                        | **Valor default**           |
| ---------------  | -------------- | ------------------------------------- | ----------------------------|
| Data de resposta | Data           | -                                     | -                           | 
| Hora de resposta | Hora           | -                                     | -                           |
| Resposta         | Área de Texto  | Máximo 200 caracteres                 | "Obrigado por seu feedback" |

| **Comandos**    | **Destino**                    | **Tipo** |
| --------------- | ------------------------------ | -------- |
| Finalizar processo | Fim do processo             | default  |


**Visualizar a resposta**

| **Campo**        | **Tipo**       | **Restrições**                        | **Valor default**           |
| ---------------  | -------------- | ------------------------------------- | ----------------------------|
| Nome             | Caixa de Textp | Não Editavel                          |                             | 
| Data de resposta | Data           | Não Editavel                          |                             | 
| Hora de resposta | Hora           | Não Editavel                          |                             |
| Resposta         | Área de Texto  | Não Editavel                          |                             | 


