### 3.3.4 Processo 4 – Feedback Pós-Eventos

_Apresente aqui o nome e as oportunidades de melhoria para o processo 4. 
Em seguida, apresente o modelo do processo 4, descrito no padrão BPMN._

![Exemplo de um Modelo BPMN do PROCESSO 4](images/feedback_pos_evento.png )


#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 4. 
Devem estar relacionadas com o modelo de processo apresentado anteriormente._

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

