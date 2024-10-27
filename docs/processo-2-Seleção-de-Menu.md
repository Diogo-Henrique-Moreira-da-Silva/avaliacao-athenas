### 3.3.1 Processo 2 – Seleção do Menu

![Processo_Seleçao_Menu](https://github.com/user-attachments/assets/1ebf9209-aa2a-4f4a-bf53-9b81b2e64604)

### Descrição Geral
O processo de Seleção do Menu é uma etapa fundamental na organização de eventos, onde o cliente escolhe as opções de pratos e bebidas que serão servidos. Esse processo é conduzido pelo gerente do buffet e envolve a personalização do cardápio de acordo com as preferências e necessidades do cliente. O objetivo é garantir que as escolhas do menu estejam de acordo com o tema e o público do evento, oferecendo uma experiência gastronômica de qualidade.
## Oportunidades de Melhoria:

1. **Automatização do processo de busca de restaurantes**:
   - **Problema atual**: A busca por restaurantes e envio de orçamentos é manual, feita pelo Gerente do Buffet. Isso pode aumentar o tempo do processo e diminuir a agilidade na resposta ao cliente.
   - **Solução**: Automatizar a busca por restaurantes, utilizando uma plataforma integrada que localize restaurantes com base em critérios como disponibilidade, localização e tipo de menu.

2. **Envio automatizado de orçamentos**:
   - **Problema atual**: O envio de orçamentos tanto para os restaurantes quanto para os clientes é manual, o que pode resultar em atrasos ou erros humanos.
   - **Solução**: Implementar um sistema automatizado de envio de orçamentos, que permita ao gerente e aos restaurantes submeterem seus orçamentos diretamente por meio de uma plataforma centralizada.

3. **Feedback em tempo real**:
   - **Problema atual**: Não há um mecanismo para o cliente fornecer feedback instantâneo sobre os orçamentos recebidos, o que pode atrasar a seleção final do restaurante.
   - **Solução**: Adicionar uma funcionalidade para que o cliente possa aprovar ou rejeitar orçamentos diretamente no sistema, agilizando a tomada de decisão.

4. **Integração com sistema de pagamento**:
   - **Problema atual**: A confirmação do orçamento e a comunicação com o restaurante são feitas de forma separada do processo de pagamento, o que pode gerar confusão e atrasos.
   - **Solução**: Integrar o sistema com uma plataforma de pagamento, permitindo que o cliente faça o pagamento diretamente após escolher o restaurante.

5. **Melhor comunicação e acompanhamento do status do pedido**:
   - **Problema atual**: O acompanhamento do status do pedido, como o recebimento do orçamento e a escolha do restaurante, não é transparente para o cliente.
   - **Solução**: Criar um painel de acompanhamento para o cliente e o gerente, mostrando o status de cada etapa do processo em tempo real.

---

#### Detalhamento das atividades

## Descrição das Propriedades das Atividades do Processo 1
# Processo de Seleção do Menu

### Atividade: Preencher formulário para o menu
- **Responsável**: Cliente
- **Descrição**: O cliente preenche um formulário com as informações necessárias para o evento, como a data, hora, tipo de menu, e outras preferências.
- **Entrada**: Informações do cliente (nome, e-mail), preferências do menu, data e hora do evento.
- **Saída**: Formulário preenchido e enviado ao gerente do buffet.
- **Tipo de Campo**: 
  - Nome: Caixa de texto
  - E-mail: Caixa de texto (formato e-mail)
  - Data: Campo de data
  - Hora: Campo de hora
  - Preferências de menu: Seleção múltipla

### Atividade: Analisar formulário
- **Responsável**: Gerente do Buffet
- **Descrição**: O gerente analisa as informações do formulário enviado pelo cliente para garantir que o pedido está correto e completo.
- **Entrada**: Formulário preenchido pelo cliente.
- **Saída**: Validação ou pedido de correção.
- **Tipo de Campo**: N/A

### Atividade: Postar busca por Restaurante
- **Responsável**: Gerente do Buffet
- **Descrição**: O gerente realiza uma busca manual ou automatizada por restaurantes que possam atender ao pedido do cliente.
- **Entrada**: Informações do pedido (tipo de menu, data, hora, etc.).
- **Saída**: Lista de restaurantes interessados.
- **Tipo de Campo**: N/A

### Atividade: Enviar orçamentos para o cliente
- **Responsável**: Gerente do Buffet
- **Descrição**: Após receber as respostas dos restaurantes, o gerente envia os orçamentos para o cliente, apresentando as opções disponíveis.
- **Entrada**: Orçamentos dos restaurantes.
- **Saída**: Orçamentos enviados ao cliente para avaliação.
- **Tipo de Campo**: Arquivo (orçamento)

### Atividade: Escolher o Restaurante
- **Responsável**: Cliente
- **Descrição**: O cliente avalia os orçamentos recebidos e escolhe um restaurante para seu evento.
- **Entrada**: Orçamentos enviados pelo gerente.
- **Saída**: Confirmação do restaurante escolhido.
- **Tipo de Campo**: Seleção única

### Atividade: Confirmar com o Restaurante
- **Responsável**: Gerente do Buffet
- **Descrição**: O gerente confirma com o restaurante a escolha feita pelo cliente e finaliza o processo.
- **Entrada**: Restaurante escolhido pelo cliente.
- **Saída**: Confirmação da reserva com o restaurante.
- **Tipo de Campo**: N/A



**Preencher dados do evento**

| Campo                     | Tipo           | Restrições               | Valor default |
|---------------------------|----------------|--------------------------|---------------|
| Nome                      | Caixa de Texto | Obrigatório              |               |
| E-mail                    | Caixa de Texto | Formato de e-mail        |               |
| Telefone                  | Número         |                          |               |
| Data do evento            | Data           | Obrigatório              |               |
| Hora do evento            | Hora           |                          |               |
| Quantidade de convidados  | Número         | Obrigatório              |               |
| Tipo de menu              | Seleção única  | Opções: Vegetariano, Carnívoro, etc. |   |
| Valor do orçamento        | Número         |                          |               |
| Descrição                 | Área de Texto  |                          |               |

**Comandos**:

| Nome do botão/link | Atividade/processo de destino       | Tipo     |
|--------------------|-------------------------------------|----------|
| Enviar formulário   | Analisar Formulário (Gerente do Buffet) | default |

**Analisar formulário (Gerente do Buffet)**

| Campo                     | Tipo           | Restrições              | Valor default |
|---------------------------|----------------|-------------------------|---------------|
| Nome                      | Caixa de Texto | Não edítavel            |               |
| Telefone                  | Número         | Não Edítavel            |               |
| E-mail                    | Caixa de Texto | Não edítavel            |               |
| Data do evento            | Data           | Não edítavel            |               |
| Hora do evento            | Hora           | Não edítavel            |               |
| Quantidade de convidados  | Número         | Não edítavel            |               |
| Tipo de menu              | Seleção única  | Não edítavel            |               |
| Valor do orçamento        | Número         | Não edítavel            |               |
| Descrição                 | Área de Texto  | Não edítavel            |               |



**Escolher o Restaurante (Cliente)**

| Campo                   | Tipo         | Restrições   | Valor default |
|-------------------------|--------------|--------------|---------------|
| Restaurante preferido    | Seleção única |              |               |
| Condições especiais      | Área de Texto |              |               |

**Comandos**:

| Nome do botão/link | Atividade/processo de destino     | Tipo     |
|--------------------|-----------------------------------|----------|
| Confirmar restaurante | Confirmar com o restaurante (Gerente do Buffet) | default |

**Postar busca por Restaurante (Gerente do Buffet)**
| Campo                      | Tipo          | Restrições   | Valor default |
|----------------------------|---------------|--------------|---------------|
| Quantidade de convidados   | Número        |              |               |
| Requisitos de menu         | Área de Texto |              |               |
| Limite de orçamento        | Número        |              |               |
| Data e Hora de envio       | Data e Hora   |              |               |
| Tipo de menu               | Seleção única |              |               |
| Descrição                  | Área de Texto |              |               |

**Comandos**:

| Nome do botão/link | Atividade/processo de destino     | Tipo     |
|--------------------|-----------------------------------|----------|
| Enviar pedido       | Enviar orçamento para o restaurante (Restaurante) | default |

**Analisar Pedido (Restaurante)**
| Campo                      | Tipo          | Restrições    | Valor default |
|----------------------------|---------------|---------------|---------------|
| Quantidade de convidados   | Número        |Não edítavel   |               |
| Requisitos de menu         | Área de Texto |Não edítavel   |               |
| Limite de orçamento        | Número        |Não edítavel   |               |
| Data e Hora de envio       | Data e Hora   |Não edítavel   |               |
| Tipo de menu               | Seleção única |Não edítavel   |               |
| Descrição                  | Área de Texto |Não edítavel   |               |

**Enviar orçamento para o Buffet (Restaurante)**
| Campo                      | Tipo         | Restrições   | Valor default |
|----------------------------|--------------|--------------|---------------|
| Valor do orçamento         | Número       |              |               |
| Condições de pagamento     | Área de Texto|              |               |
| Arquivo de proposta        | Arquivo      | Formatos: PDF, DOCX |         |

**Comandos**:

| Nome do botão/link | Atividade/processo de destino     | Tipo     |
|--------------------|-----------------------------------|----------|
| Enviar orçamento    | Enviar orçamentos para o cliente (Gerente do Buffet) | default |

**Confirmar com o Restaurante (Cliente)**
| Campo                      | Tipo         | Restrições   | Valor default |
|----------------------------|--------------|--------------|---------------|
| Restaurante escolhido      | Seleção única | Obrigatório  |               |
| Data de confirmação        | Data e Hora  | Obrigatório  |               |

**Comandos**:

| Nome do botão/link | Atividade/processo de destino     | Tipo     |
|--------------------|-----------------------------------|----------|
| Confirmar           | Finalizar processo               | default  |


