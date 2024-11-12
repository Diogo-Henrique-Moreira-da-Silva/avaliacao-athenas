### 3.3.3 Processo 3 – Seleção de Garçons

![Garçom (2)](https://github.com/user-attachments/assets/c093f22f-22c1-4eae-b720-afe982de52a3)

### Descrição Geral
O processo de Seleção de Garçons é uma fase crítica para assegurar que a equipe de atendimento do evento esteja qualificada e preparada para atender as expectativas do cliente. Conduzido pelo gerente do buffet, esse processo inclui a análise de perfis e a escolha de profissionais adequados para o tipo de evento. O objetivo é garantir que os garçons selecionados possuam as habilidades e a experiência necessárias para proporcionar um atendimento eficiente e de alta qualidade.
### Preencher Formulário de Procura (Gerente Buffet)

| Campo                       | Tipo           | Restrições            | Valor Default |
|-----------------------------|----------------|-----------------------|---------------|
| Idade Minima                | Caixa de texto |                       |               |
| Cargo                       | Caixa de Texto |                       |               |
| Descrição da Vaga de Emprego| Área de texto  |                       |               |
| Experiência Prévia          | Área de texto  |                       |               |
| Qualificações Procuradas    | Área de texto  |                       |               |
| Atuação                     | Área de texto  |                       |               |
| Data e Jornada de Trabalho  | Caixa de Texto |                       |               |
| Atuação                     | Área de texto  |                       |               |
| CEP                         | Caixa de Texto |                       |               |
| Bairro                      | Caixa de Texto |                       |               |
| Rua                         | Caixa de Texto |                       |               |
| Número                      | Caixa de Texto |                       |               |
| Salário                     | Caixa de Texto |                       |               |
| Benefícios                  | Caixa de Texto |                       |               |


**Comandos:**

| Nome do botão/link    | Destino                                | Tipo   |
|-----------------------|----------------------------------------|--------|
| Publicar Vaga         | Analisar Vaga                          | default|
| Busca                 | Encontra palavra                       | default|


### Analisar Vaga

| Campo                       | Tipo           | Restrições            | Valor Default |
|-----------------------------|----------------|-----------------------|---------------|
| Cargo                       | Não Editavel   |                       |               |
| Idade Minima                | Não Editavel   |                       |               |
| Buffet                      | Não Editavel   |                       |               |
| Descrição da Vaga de Emprego| Não Editavel   |                       |               |
| Experiência Prévia          | Não Editavel   |                       |               |
| Qualificações Procuradas    | Não Editavel   |                       |               |
| Atuação                     | Não Editavel   |                       |               |
| Data e Jornada de Trabalho  | Não Editavel   |                       |               |
| Atuação                     | Não Editavel   |                       |               |
| Endereço                    | Não Editavel   |                       |               |
| Salário                     | Não Editavel   |                       |               |
| Benefícios                  | Não Editavel   |                       |               |
| Status                      | Não Editavel   |                       |               |



**Comandos:**
| Nome do botão/link | Atividade/processo de destino                    | Tipo   |
|--------------------|--------------------------------------------------|--------|
| Candidatar-se      | Envia candidatura para o Banco de Dados          | default|
| Busca              | Encontra palavra                                 | default|



### Analisar Candidatura

| Campo                       | Tipo           | Restrições            | Valor Default |
|-----------------------------|----------------|-----------------------|---------------|
| Cargo                       | Não Editavel   |                       |               |
| Descrição da Vaga de Emprego| Não Editavel   |                       |               |
| Data e Jornada de Trabalho  | Não Editavel   |                       |               |
| Endereço                    | Não Editavel   |                       |               |
| Nome                        | Não Editavel   |                       |               |
| Telefone                    | Não Editavel   |                       |               |
| Status                      | Não Editavel   |                       |               |


**Comandos:**
| Nome do botão/link | Atividade/processo de destino                    | Tipo   |
|--------------------|--------------------------------------------------|--------|
| Publicar Vaga      | Redidreciona para o formulario                   | default|
| Fechar Vaga        | Muda os status da vaga no Banco de Dados         | default|
| Aceitar            | Muda os status da candidatura no Banco de Dados  | default|
| Recusar            | Muda os status da candidatura no Banco de Dados  | default|


