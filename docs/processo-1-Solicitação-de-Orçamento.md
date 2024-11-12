### 3.3.2 Processo 1 – Solicitação de Orçamento

![Solicitação de Orçamento](https://github.com/user-attachments/assets/fbdb441a-b315-4ebe-8088-6365326f6f96)

### Descrição Geral
O processo de Solicitação de Orçamento visa fornecer ao cliente uma estimativa detalhada dos custos relacionados aos serviços oferecidos pelo buffet. Realizado pelo gerente, essa etapa envolve a coleta de informações sobre o evento, como o número de convidados, data e tipo de menu, para gerar um orçamento preciso. O objetivo é fornecer uma visão clara e transparente dos custos, permitindo ao cliente tomar decisões informadas sobre a contratação dos serviços.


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
