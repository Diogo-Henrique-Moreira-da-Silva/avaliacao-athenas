### 3.3.3 Processo 3 – Seleção de Garçons

![Garçom (2)](https://github.com/user-attachments/assets/c093f22f-22c1-4eae-b720-afe982de52a3)

### Descrição Geral
O processo de Seleção de Garçons é uma fase crítica para assegurar que a equipe de atendimento do evento esteja qualificada e preparada para atender as expectativas do cliente. Conduzido pelo gerente do buffet, esse processo inclui a análise de perfis e a escolha de profissionais adequados para o tipo de evento. O objetivo é garantir que os garçons selecionados possuam as habilidades e a experiência necessárias para proporcionar um atendimento eficiente e de alta qualidade.
## Oportunidades de Melhoria:

1. **Automatização de tarefas**:
   - **Problema atual**: O envio de e-mails aos candidatos sobre o status de suas candidaturas é feito manualmente, o que pode gerar atrasos e inconsistências.
   - **Solução**: Implementar um sistema automatizado para o envio de e-mails personalizados, informando os candidatos sobre o recebimento, avaliação e resultado final de suas candidaturas.

   - **Problema atual**: O processo de preenchimento do formulário de inscrição é feito em papel ou manualmente, o que aumenta a margem de erro e o tempo gasto.
   - **Solução**: Permitir que os candidatos preencham o formulário de inscrição de forma online, agilizando o processo e minimizando erros.

2. **Integração com sistemas**:
   - **Problema atual**: A gestão dos candidatos não está integrada com o sistema de recursos humanos, dificultando o acompanhamento do processo de seleção e a geração de relatórios.
   - **Solução**: Integrar o processo de seleção com o sistema de gestão de RH para facilitar o acompanhamento dos candidatos e automatizar a criação de relatórios.

   - **Problema atual**: As vagas são divulgadas de forma descentralizada, o que dificulta a recepção e a organização das candidaturas.
   - **Solução**: Utilizar um portal de empregos para centralizar a divulgação de vagas e receber as candidaturas de forma mais organizada e eficiente.

3. **Melhoria da experiência do candidato**:
   - **Problema atual**: Os candidatos que não são selecionados muitas vezes não recebem feedback sobre o motivo da decisão, o que prejudica a experiência e a transparência do processo.
   - **Solução**: Oferecer feedback detalhado aos candidatos não selecionados, explicando os motivos da decisão e destacando seus pontos fortes.

   - **Problema atual**: O processo de resposta aos candidatos é lento, o que pode impactar negativamente a experiência e aumentar a incerteza.
   - **Solução**: Reduzir o tempo de resposta aos candidatos, desde o recebimento da candidatura até a comunicação do resultado final, agilizando o processo como um todo.

4. **Análise de dados**:
   - **Problema atual**: A empresa não possui um processo padronizado para analisar dados sobre o processo de seleção, o que dificulta a tomada de decisões informadas.
   - **Solução**: Gerar relatórios com dados relevantes, como o perfil dos candidatos e o tempo médio de contratação, para auxiliar na tomada de decisão e no aprimoramento do processo.

   - **Problema atual**: Não há uma análise sistemática dos dados para identificar gargalos no processo de seleção.
   - **Solução**: Utilizar a análise de dados para identificar pontos críticos e propor melhorias no processo de seleção.

5. **Padronização da avaliação**:
   - **Problema atual**: Os critérios de avaliação dos candidatos não são claros, o que pode gerar inconsistências e falta de imparcialidade no processo de seleção.
   - **Solução**: Estabelecer critérios claros e objetivos para a avaliação dos candidatos, garantindo um processo mais imparcial e consistente.

   - **Problema atual**: Os avaliadores não recebem treinamento adequado para aplicar os critérios de forma uniforme e justa.
   - **Solução**: Oferecer treinamento especializado aos avaliadores, garantindo que todos utilizem os critérios de avaliação de forma adequada e eficiente.

---

## Descrição das Propriedades das Atividades do Processo 3

#### Detalhamento das atividades

# Processo de Seleção de Garçons

### Atividade: Formulário de procura
- **Responsável**: Gerente do Buffet
- **Descrição**: Criar um documento formal com os requisitos e expectativas para a vaga de garçom, que servirá como base para as próximas etapas do processo de seleção.
- **Entrada**: Nenhuma (a atividade inicia o processo).
- **Saída**: Formulário de procura preenchido.
- **Tipo de Campo**:
  - Nome da vaga: Caixa de texto
  - Requisitos: Caixa de texto (formato livre)
  - Experiência exigida: Caixa de seleção
  - Disponibilidade: Caixa de seleção múltipla

---

### Atividade: Analisar vaga
- **Responsável**: Gerente do Buffet
- **Descrição**: Divulgar a vaga de garçom utilizando as informações do formulário de procura para atrair candidatos.
- **Entrada**: Formulário de procura preenchido.
- **Saída**: Vaga publicada em portais de emprego, redes sociais, etc.
- **Tipo de Campo**: N/A

---

### Atividade: Enviar candidatura
- **Responsável**: Garçom (Candidato)
- **Descrição**: O candidato demonstra interesse na vaga, enviando seus documentos (currículo, carta de apresentação) para avaliação.
- **Entrada**: Vaga publicada.
- **Saída**: Candidatura enviada para o gerente.
- **Tipo de Campo**: Arquivo (currículo e carta de apresentação)

---

### Atividade: O candidato é apto para a vaga?
- **Responsável**: Gerente do Buffet
- **Descrição**: Avaliar se o perfil do candidato corresponde aos requisitos definidos no formulário de procura, verificando se ele é adequado para a vaga.
- **Entrada**: Candidatura enviada.
- **Saída**: Decisão (sim ou não).
- **Tipo de Campo**: Seleção binária (sim/não)

---

### Atividade: Negar candidatura
- **Responsável**: Gerente do Buffet
- **Descrição**: Caso o candidato não atenda aos requisitos, informar que ele não foi selecionado para a vaga.
- **Entrada**: Decisão negativa da avaliação.
- **Saída**: Comunicação de negativa ao candidato.
- **Tipo de Campo**: Caixa de texto (mensagem personalizada)

---

### Atividade: Aceitar candidatura
- **Responsável**: Gerente do Buffet
- **Descrição**: Se o candidato for considerado apto, oferecer a vaga e iniciar o processo de contratação.
- **Entrada**: Decisão positiva da avaliação.
- **Saída**: Oferta de emprego ao candidato.
- **Tipo de Campo**: Caixa de seleção (aceitar/rejeitar oferta)



_Os tipos de dados a serem utilizados são:_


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


