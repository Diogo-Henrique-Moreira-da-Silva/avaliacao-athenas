### 3.3.4 Processo 4 – Feedback Pós-Eventos

## Diagrama BPMN do Processo 4

![Exemplo de um Modelo BPMN do PROCESSO 4](images/feedback_pos_evento.png )

### Nome do Processo 4: Feedback Pós-Eventos

### Descrição Geral
O processo de feedback pós-evento é uma etapa essencial para coletar informações sobre a satisfação dos clientes após a realização de um evento. Ele é realizado pelo gerente do buffet e tem como objetivo avaliar o desempenho dos serviços prestados e identificar possíveis áreas de melhoria, com base nas respostas fornecidas pelos clientes.

### Oportunidades de Melhoria
- **Automatização Completa do Processo:** O envio do formulário de feedback, assim como o acompanhamento das respostas, pode ser automatizado por meio de um sistema de CRM. Isso garantirá que o processo ocorra sem a necessidade de ações manuais, aumentando a eficiência e reduzindo o tempo de resposta.
- **Notificações Automáticas:** Caso o cliente não responda ao formulário em um período específico (ex.: 7 dias), o sistema pode enviar lembretes automáticos, aumentando a chance de receber feedback.
- **Integração com Redes Sociais ou Plataformas de Avaliação:** O feedback poderia ser compartilhado em redes sociais ou plataformas de avaliação de eventos, ajudando a divulgar o trabalho da empresa e captar novos clientes.
- **Personalização do Feedback:** Melhorar a personalização das perguntas de feedback com base no tipo de evento realizado, tornando o processo mais relevante para o cliente e gerando insights mais valiosos para o buffet.
- **Relatórios Automáticos:** Implementar uma ferramenta de análise de dados para consolidar automaticamente as respostas em relatórios de desempenho, facilitando a visualização de métricas de satisfação ao longo do tempo.

### Modelo do Processo 4 – Feedback Pós-Evento
1. **Enviar formulário de feedback:**
   - O processo se inicia com o gerente do buffet enviando o formulário de feedback para o cliente.
   - Isso pode ser feito manualmente ou por meio de um sistema automatizado de envio de e-mails.
   
2. **Receber formulário:**
   - O cliente recebe o formulário e pode decidir se vai respondê-lo ou não. O sistema deve registrar quando o cliente visualiza o formulário.
   
3. **Decisão (Responder feedback?):**
   - Caso o cliente decida não responder, o processo é encerrado automaticamente.
   - Se o cliente optar por responder, o processo continua.
   
4. **Preencher e enviar formulário:**
   - O cliente preenche o formulário com sua avaliação e comentários sobre o evento.
   - Os campos típicos incluem: satisfação geral, qualidade do serviço, organização do evento, entre outros.
   
5. **Responder:**
   - O gerente recebe o feedback e pode optar por enviar uma resposta de agradecimento ao cliente, finalizando o processo.
   
6. **Encerramento do processo:**
   - O processo é encerrado com a resposta ao cliente ou quando o cliente não responde ao formulário.




#### Detalhamento das atividades

### Atividade 1: Enviar formulário feedback
**Responsável**: Gerente do Buffet  
**Descrição**: O gerente do buffet envia um formulário de feedback ao cliente logo após o término do evento.  
**Objetivo**: Coletar feedback do cliente sobre a qualidade dos serviços prestados.  
**Campos**:
- **Destinatário**: E-mail do cliente para onde o formulário será enviado.
- **Data de envio**: A data em que o formulário foi enviado.
- **Hora de envio**: A hora exata em que o formulário foi disparado.

**Comandos**:
- **Enviar**: Envia o formulário para o cliente, desencadeando a próxima atividade (Receber formulário).

---

### Atividade 2: Receber formulário
**Responsável**: Cliente  
**Descrição**: O cliente recebe o formulário de feedback enviado pelo gerente do buffet.  
**Objetivo**: Verificar se o cliente está disposto a preencher o formulário de feedback.  
**Campos**:
- **Data de recebimento**: Data em que o formulário foi recebido pelo cliente.
- **Hora de recebimento**: Hora em que o formulário foi recebido.

**Comandos**:
- **Confirmar recebimento**: Verifica se o cliente recebeu o formulário e segue para a próxima decisão (Responder feedback?).

---

### Atividade 3: Preencher e enviar formulário
**Responsável**: Cliente  
**Descrição**: O cliente decide se preenche ou não o formulário de feedback. Se o cliente escolher preenchê-lo, ele será enviado ao gerente.  
**Objetivo**: Capturar a avaliação e opiniões do cliente sobre o evento.  
**Campos**:
- **Nome do Cliente**: Nome do cliente que está preenchendo o formulário.
- **Data de preenchimento**: Data em que o cliente está respondendo o formulário.
- **Hora de preenchimento**: Hora em que o formulário foi preenchido.
- **Avaliação**: Uma nota de 0 a 10 para o serviço prestado.
- **Comentários**: Comentários adicionais sobre a experiência do cliente.

**Comandos**:
- **Enviar formulário**: Após preenchido, o cliente submete o formulário, enviando os dados ao gerente.

---

### Atividade 4: Responder
**Responsável**: Gerente do Buffet  
**Descrição**: O gerente recebe e responde ao feedback do cliente.  
**Objetivo**: Agradecer o cliente pelo feedback e encerrar o processo.  
**Campos**:
- **Data de resposta**: Data em que o gerente responde ao cliente.
- **Hora de resposta**: Hora em que a resposta foi enviada.
- **Agradecimento**: Mensagem de agradecimento personalizada enviada ao cliente, geralmente expressando gratidão pelo feedback.

**Comandos**:
- **Finalizar processo**: O gerente encerra o processo após responder ao feedback do cliente.

---

_Os tipos de dados a serem utilizados são:_

_* **Área de texto** - campo texto de múltiplas linhas_

_* **Caixa de texto** - campo texto de uma linha_

_* **Número** - campo numérico_

_* **Data** - campo do tipo data (dd-mm-aaaa)_

_* **Hora** - campo do tipo hora (hh:mm:ss)_

_* **Data e Hora** - campo do tipo data e hora (dd-mm-aaaa, hh:mm:ss)_

_* **Imagem** - campo contendo uma imagem_

_* **Seleção única** - campo com várias opções de valores que são mutuamente exclusivas (tradicional radio button ou combobox)_

_* **Seleção múltipla** - campo com várias opções que podem ser selecionadas mutuamente (tradicional checkbox ou listbox)_

_* **Arquivo** - campo de upload de documento_

_* **Link** - campo que armazena uma URL_

_* **Tabela** - campo formado por uma matriz de valores_

**Enviar formulário feedback**

| **Campo**       | **Tipo**       | **Restrições**                        | **Valor default** |
| --------------- | -------------- | ------------------------------------- | ----------------- |
| Destinatário    | Caixa de Texto | Formato de e-mail                     | -                 |
| Data de envio   | Data           | Deve ser maior ou igual à data do evento | -              |
| Hora de envio   | Hora           | -                                     | -                 |

| **Comandos**    | **Destino**                 | **Tipo** |
| --------------- | --------------------------- | -------- |
| Enviar          | Atividade "Receber formulário" | default  |


**Receber formulário**

| **Campo**       | **Tipo**       | **Restrições**                        | **Valor default** |
| --------------- | -------------- | ------------------------------------- | ----------------- |
| Data de recebimento | Data           | Deve ser maior ou igual à data de envio | -                 |
| Hora de recebimento | Hora           | -                                     | -                 |

| **Comandos**    | **Destino**                    | **Tipo** |
| --------------- | ------------------------------ | -------- |
| Confirmar recebimento | Atividade "Preencher e enviar formulário" | default  |


**Preencher e enviar formulário**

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

**Responder**

| **Campo**       | **Tipo**       | **Restrições**                        | **Valor default** |
| --------------- | -------------- | ------------------------------------- | ----------------- |
| Data de resposta | Data           | -                                     | -                 |
| Hora de resposta | Hora           | -                                     | -                 |
| Agradecimento   | Área de Texto  | Máximo 200 caracteres                 | "Obrigado por seu feedback" |

| **Comandos**    | **Destino**                    | **Tipo** |
| --------------- | ------------------------------ | -------- |
| Finalizar processo | Fim do processo              | default  |

