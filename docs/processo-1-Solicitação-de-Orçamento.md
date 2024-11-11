### 3.3.2 Processo 1 – Solicitação de Orçamento

![Solicitação de Orçamento](https://github.com/user-attachments/assets/fbdb441a-b315-4ebe-8088-6365326f6f96)

### Descrição Geral
O processo de Solicitação de Orçamento visa fornecer ao cliente uma estimativa detalhada dos custos relacionados aos serviços oferecidos pelo buffet. Realizado pelo gerente, essa etapa envolve a coleta de informações sobre o evento, como o número de convidados, data e tipo de menu, para gerar um orçamento preciso. O objetivo é fornecer uma visão clara e transparente dos custos, permitindo ao cliente tomar decisões informadas sobre a contratação dos serviços.
## Oportunidades de Melhoria:
1. **Automatização do Contato com o Cliente:**
 - **Problema atual:** O contato final com o cliente é feito manualmente, o que pode gerar atrasos e aumentar a carga de trabalho do gerente. 

- **Solução:** Automatizar o envio de e-mails ou mensagens de confirmação para os clientes ao término do processo, evitando a necessidade de contato manual.

2. **Simplificação do Cadastro:**
- **Problema atual:** O processo de cadastro de novos clientes é demorado e pode desencorajar potenciais usuários do sistema. 
- **Solução:** Implementar uma opção de cadastro rápido através de integração com redes sociais ou login via e-mail único, facilitando o acesso ao sistema e agilizando o processo.

3. **Preenchimento Automático do Formulário:**
- **Problema atual:** O cliente precisa preencher manualmente todas as informações a cada solicitação de orçamento, mesmo que já tenha realizado pedidos anteriormente. 
- **Solução:** Introduzir uma funcionalidade de preenchimento automático do formulário de orçamento utilizando dados de eventos anteriores, otimizando o tempo de preenchimento e simplificando o processo.

4. **Feedback Automático:** 
- **Problema atual:** Não há um sistema padronizado para que o cliente forneça feedback sobre sua experiência após a solicitação do orçamento. 
- **Solução:** Incluir uma funcionalidade de feedback automatizado logo após o envio do orçamento, permitindo ao cliente avaliar sua experiência e melhorando o acompanhamento da satisfação do cliente.

---


#### Detalhamento das atividades

## Descrição das Propriedades das Atividades do Processo 1


# Processo de Solicitação de Orçamento

### Atividade: Entrar no site
- **Responsável**: Cliente
- **Descrição**: O cliente acessa o site do buffet para iniciar o processo de solicitação de orçamento.
- **Entrada**: Nenhuma (cliente entra no site diretamente).
- **Saída**: Acesso ao sistema de solicitação de orçamento.
- **Tipo de Campo**: 
  - Link para o site: Link

---

### Atividade: Verificar cadastro
- **Responsável**: Sistema
- **Descrição**: O sistema verifica automaticamente se o cliente já possui cadastro na plataforma.
- **Entrada**: Informações de cadastro do cliente.
- **Saída**: Validação do cadastro (sim ou não).
- **Tipo de Campo**: 
  - Checkbox de cadastro: Seleção única ("Sim" ou "Não")

---

### Atividade: Realizar login
- **Responsável**: Cliente
- **Descrição**: Se o cliente já possui cadastro, ele realiza o login no sistema para continuar o processo.
- **Entrada**: E-mail e senha do cliente.
- **Saída**: Cliente autenticado e acesso ao sistema.
- **Tipo de Campo**: 
  - E-mail: Caixa de texto (formato e-mail)
  - Senha: Caixa de texto (mínimo 8 caracteres)

---

### Atividade: Realizar cadastro
- **Responsável**: Cliente
- **Descrição**: Caso o cliente não tenha cadastro, ele cria uma nova conta no sistema.
- **Entrada**: Dados do cliente (nome, e-mail, telefone, senha).
- **Saída**: Conta criada no sistema.
- **Tipo de Campo**:
  - Nome completo: Caixa de texto (mínimo 3 caracteres)
  - E-mail: Caixa de texto (formato e-mail)
  - Telefone: Número
  - Senha: Caixa de texto (mínimo 8 caracteres)

---

### Atividade: Escolher um buffet
- **Responsável**: Cliente
- **Descrição**: O cliente escolhe um dos buffets disponíveis para solicitar o orçamento.
- **Entrada**: Lista de buffets disponíveis.
- **Saída**: Buffet selecionado para solicitação.
- **Tipo de Campo**: 
  - Seleção de buffet: Seleção única

---

### Atividade: Preencher formulário de orçamento
- **Responsável**: Cliente
- **Descrição**: O cliente preenche o formulário com as informações necessárias para a solicitação de orçamento.
- **Entrada**: Dados do evento (data, número de convidados, orçamento disponível).
- **Saída**: Formulário preenchido e enviado ao gerente do buffet.
- **Tipo de Campo**:
  - Data do evento: Campo de data (formato dd-mm-aaaa)
  - Número de pessoas: Número
  - Orçamento: Caixa de texto (mínimo 20 caracteres)

---

### Atividade: Entrar em contato com o cliente
- **Responsável**: Gerente do Buffet
- **Descrição**: Após o envio do formulário, o gerente entra em contato com o cliente para discutir detalhes do orçamento.
- **Entrada**: Formulário preenchido pelo cliente.
- **Saída**: Comunicação estabelecida com o cliente.
- **Tipo de Campo**:
  - Método de contato: Seleção única (E-mail, Telefone)

---

### Atividade: Aceitar orçamento?
- **Responsável**: Cliente
- **Descrição**: O cliente decide se aceita ou recusa o orçamento fornecido pelo buffet.
- **Entrada**: Orçamento enviado pelo gerente.
- **Saída**: Decisão do cliente sobre o orçamento (aceitar ou recusar).
- **Tipo de Campo**:
  - Decisão sobre orçamento: Seleção única (Sim, Não)

---

### Atividade: Negar orçamento
- **Responsável**: Cliente
- **Descrição**: Caso o cliente recuse o orçamento, o processo de solicitação é encerrado.
- **Entrada**: Decisão do cliente.
- **Saída**: Orçamento recusado e encerramento do processo.
- **Tipo de Campo**:
  - Mensagem de encerramento: Caixa de texto (Orçamento recusado)

---

### Atividade: Enviar aceitação
- **Responsável**: Sistema
- **Descrição**: Se o cliente aceitar o orçamento, uma mensagem de confirmação é enviada automaticamente.
- **Entrada**: Decisão do cliente.
- **Saída**: Mensagem de confirmação enviada ao cliente.
- **Tipo de Campo**:
  - Mensagem de confirmação: Caixa de texto (Orçamento aceito)

---

**Visualizar página principal**

| Campo           | Tipo             | Restrições                          | Valor default |
|-----------------|------------------|-------------------------------------|---------------|
| Sobre o Atenas  | Caixa de Texto   | Não editavel                        |               |
| Nossos Serviços | Imagens e Caixa de Texto   | Casamento, Formatura, Aniversario, Eventos Corporativos, Confraternizações|               |
| Depoimentos     | Caixa de Texto   | Não editavel                        |               |
| Sobre o Atenas  | Caixa de Texto   | Não editavel                        |               |

| Comandos        | Destino                                    | Tipo     |
|-----------------|--------------------------------------------|----------|
| Área do Cliente | Início do processo de login/Registro       | default  |
| Sobre o Athenas | Rolagem da pagina                          | default  |
| Nossos Serviços | Rolagem da pagina                          | default  |
| Depoimentos     | Rolagem da pagina                          | default  |
| Inscrever-me    | Início do processo de login/Registro       | default  |
| Logout          | Apaga dados do LocalStorage                | default  |
| Acompanhar      | Redireciona para a pagina de acompanhamento| default  |


**Realizar cadastro**

| Campo           | Tipo             | Restrições                          | Valor default |
|-----------------|------------------|-------------------------------------|---------------|
| identificador   | Seleção única    | Cliente, BuffeT, Garçom             |               |
| nome completo   | Caixa de Texto   | Mínimo de 3 caracteres              |               |
| e-mail          | Caixa de Texto   | Formato de e-mail                   |               |
| senha           | Caixa de Texto   | Mínimo de 8 caracteres              |               |
| CPF/CNPJ        | Caixa de Texto   | Mínimo de 11 caracteres             |               |
| CEP             | Número           | Somente números                     |               |
| Rua             | Caixa de Texto   | Mínimo de 8 caracteres              |               |
| Numero          | Número           | Mínimo de 2 caracteres              |               |
| Complemento     | Caixa de Texto   | Mínimo de 2 caracteres              |               |
| telefone        | Número           | Somente números                     |               |
| Bairro          | Caixa de Texto   | Mínimo de 8 caracteres              |               |


| Comandos        | Destino                        | Tipo     |
|-----------------|--------------------------------|----------|
| Registrar-se    | Início do processo de login    | default  |
| Ja tem login    | Realizar Login                 | default  |




**Realizar login**

| Campo           | Tipo             | Restrições                          | Valor default |
|-----------------|------------------|-------------------------------------|---------------|
| identificador   | Seleção única    | Cliente, BuffeT, Garçom             |               |
| e-mail          | Caixa de Texto   | Formato de e-mail                   |               |
| senha           | Caixa de Texto   | Mínimo de 8 caracteres              |               |


| Comandos            | Destino                        | Tipo     |
|---------------------|--------------------------------|----------|
| Entrar              | Início do processo de login    | default  |
| Nao possui cadastro | Realizar Cadastro              | default  |




**Escolher um buffet**
| Campo           | Tipo            | Restrições                    | Valor default |
|-----------------|-----------------|-------------------------------|---------------|
| Nome            | Seleção única   | Lista de buffets disponíveis  |               |

| Comandos        | Destino                          | Tipo     |
|-----------------|----------------------------------|----------|
| selecionar      | Responder formulário de orçamento| default  |





**Preencher dados de evento**
| Campo             | Tipo            | Restrições                     | Valor default |
|----------------------------|-----------------|--------------------------------|---------------|
| Tipo de eventos            | Seleção única   | "Casamento, Aniversario, Formatura, Corpotativo Outro"|               |
| data do evento             | Data            | Formato: dd-mm-aaaa            |               |
| Horario                    | Data            | Formato: dd-mm-aaaa            |               |
| duração do eventos         | Número          | Formato: dd-mm-aaaa            |               |
| número de convidados       | Número          | Somente números                |               |
| Estado                     | Caixa de Texto  | Mínimo de 2 caracteres         |               |
| cidade                     | Caixa de Texto  | Mínimo de 2 caracteres         |               |
| CEP                        | Número          | Campo Obrigatorio              |               |
| Logradouro                 | Caixa de Texto  | Mínimo de 8 caracteres         |               |
| Bairro                     | Caixa de Texto  | Mínimo de 8 caracteres         |               |
| Numero                     | Número          | Campo Obrigatorio              |               |
| Orçamento Maximo           | Numero          | Campo Obrigatorio              |               |
| Orçamento para menu        | Seleção única   | Campo Obrigatorio              |               |
| Equipamento e/ou estrutura | Seleção única   | Campo Obrigatorio              |               |
| Outro serviço              | Seleção única   | "Manobrista, Segurança, Fottografia, limpeza, Outro"|               |


| Comandos        | Destino                        | Tipo     |
|-----------------|--------------------------------|----------|
| enviar          | Entrar em contato com o cliente| default  |

**Analise de Orçamento**
| Campo                      | Tipo            | Restrições  | Valor default |
|----------------------------|-----------------|-------------|---------------|
| Tipo de eventos            | Seleção única   | Não editavel|               |
| data do evento             | Data            | Não editavel|               |
| Horario                    | Data            | Não editavel|               |
| duração do eventos         | Número          | Não editavel|               |
| número de convidados       | Número          | Não editavel|               |
| Estado                     | Caixa de Texto  | Não editavel|               |
| cidade                     | Caixa de Texto  | Não editavel|               |
| CEP                        | Número          | Não editavel|               |
| Logradouro                 | Caixa de Texto  | Não editavel|               |
| Bairro                     | Caixa de Texto  | Não editavel|               |
| Numero                     | Número          | Não editavel|               |
| Orçamento Maximo           | Numero          | Não editavel|               |
| Orçamento para menu        | Seleção única   | Não editavel|               |
| Equipamento e/ou estrutura | Seleção única   | Não editavel|               |
| Outro serviço              | Seleção única   | Não editavel|               |
