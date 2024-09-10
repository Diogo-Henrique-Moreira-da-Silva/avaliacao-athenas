### 3.3.3 Processo 3 – Seleção de Garçons

1 - Automatização de tarefas:
Envio automático de e-mails: Implementar um sistema para enviar e-mails personalizados aos candidatos, informando sobre o status de suas candidaturas, como recebimento, avaliação e resultado final.
Preenchimento de formulário online: Permitir que os candidatos preencham o formulário de inscrição online, agilizando o processo e reduzindo a margem de erro.

2 - Integração com sistemas:
Integração com RH: Integrar o processo de seleção com o sistema de gestão de recursos humanos para facilitar o acompanhamento dos candidatos e a geração de relatórios.
Integração com portal de empregos: Utilizar um portal de empregos para divulgar as vagas e receber as candidaturas, otimizando o processo de seleção.

3 - Melhoria da experiência do candidato:
Feedback aos candidatos: Oferecer feedback aos candidatos que não foram selecionados, explicando os motivos da decisão e destacando seus pontos fortes.
Agilidade no processo: Reduzir o tempo de resposta aos candidatos, desde o recebimento da candidatura até a comunicação do resultado final.

4 - Análise de dados:
Relatórios: Gerar relatórios com dados sobre o perfil dos candidatos, tempo médio de contratação e outras métricas relevantes para a tomada de decisão.
Identificação de gargalos: Analisar os dados para identificar os pontos críticos do processo e propor melhorias.

5 - Padronização da avaliação:
Critérios claros: Estabelecer critérios claros e objetivos para a avaliação dos candidatos, garantindo a imparcialidade e a consistência do processo.
Treinamento dos avaliadores: Oferecer treinamento aos avaliadores para que possam aplicar os critérios de forma adequada e identificar os melhores candidatos.


![Garçom](https://github.com/user-attachments/assets/61a3379e-dc41-4ed5-ba05-2abd43722bf7)



#### Detalhamento das atividades

1 - Preencher formulário de procura:

Objetivo: Criar um documento formal com os requisitos e expectativas para a vaga de garçom.
Entradas: Nenhuma (a atividade inicia o processo).
Saídas: Formulário de procura preenchido.
Executor: Gerente do Buffet.
Propriedades: É a atividade inicial do processo, define o perfil do candidato desejado e serve como base para as próximas etapas.

2 - Publicar vaga:

Objetivo: Divulgar a vaga de garçom para atrair candidatos.
Entradas: Formulário de procura preenchido.
Saídas: Vaga publicada (em um portal de empregos, redes sociais, etc.).
Executor: Gerente do Buffet.
Propriedades: Utiliza o formulário de procura como base para a divulgação, ampliando o alcance da seleção.

3 - Enviar candidatura:

Objetivo: O candidato demonstra interesse na vaga e envia seus documentos para avaliação.
Entradas: Vaga publicada.
Saídas: Candidatura enviada.
Executor: Garçom (candidato).
Propriedades: É uma atividade externa ao processo principal, iniciada por um ator externo (o candidato).

4 - O candidato é apto para a vaga?:

Objetivo: Avaliar se o perfil do candidato atende aos requisitos definidos no formulário de procura.
Entradas: Candidatura enviada.
Saídas: Decisão (sim ou não).
Executor: Gerente do Buffet.
Propriedades: É uma atividade de decisão que direciona o fluxo do processo para a próxima etapa, dependendo do resultado da avaliação.

5 - Negar candidatura:

Objetivo: Informar ao candidato que ele não foi selecionado para a vaga.
Entradas: Decisão negativa da avaliação.
Saídas: Comunicação de negativa ao candidato.
Executor: Gerente do Buffet.
Propriedades: Encerra o processo para este candidato específico.

6 - Aceitar candidatura:

Objetivo: Oferecer a vaga ao candidato e iniciar o processo de contratação.
Entradas: Decisão positiva da avaliação.
Saídas: Oferta de emprego ao candidato.
Executor: Gerente do Buffet.
Propriedades: Finaliza o processo com sucesso para este candidato.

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

### Preencher Formulário de Procura (Gerente Buffet)

| Campo                  | Tipo           | Restrições            | Valor Default |
|------------------------|----------------|-----------------------|---------------|
| Nome                   | Caixa de Texto | Obrigatório           | -             |
| E-mail                 | Caixa de Texto | Formato de E-mail     | -             |
| Data do evento         | Data           | Obrigatório           | -             |
| Hora do evento         | Hora           | -                     | -             |
| Quantidade de convidados | Número        | Obrigatório           | -             |
| Tipo de menu           | Seleção única  | -                     | -             |
| Observações            | Área de Texto  | -                     | -             |

**Comandos:**

| Nome do botão/link    | Atividade/processo de destino          | Tipo   |
|-----------------------|----------------------------------------|--------|
| Enviar formulário     | Analisar Formulário (Gerente do Buffet) | default|

### Escolher o Restaurante (Cliente)

| Campo                  | Tipo           | Restrições            | Valor Default |
|------------------------|----------------|-----------------------|---------------|
| Restaurante preferido  | Seleção única  | -                     | -             |
| Condições especiais    | Área de Texto  | -                     | -             |

**Comandos:**

| Nome do botão/link    | Atividade/processo de destino           | Tipo   |
|-----------------------|-----------------------------------------|--------|
| Confirmar restaurante | Confirmar com o restaurante (Gerente Buffet) | default|

### Postar busca por Restaurante (Gerente Buffet)

| Campo                  | Tipo           | Restrições            | Valor Default |
|------------------------|----------------|-----------------------|---------------|
| Requisitos de menu     | Área de Texto  | -                     | -             |
| Limite de orçamento    | Número         | -                     | -             |
| Data e Hora de envio   | Data e Hora    | -                     | -             |

**Comandos:**

| Nome do botão/link | Atividade/processo de destino                   | Tipo   |
|--------------------|-------------------------------------------------|--------|
| Enviar pedido      | Enviar orçamento para o restaurante (Restaurante) | default|

### Enviar orçamento para o Buffet (Restaurante)

| Campo                   | Tipo           | Restrições            | Valor Default |
|-------------------------|----------------|-----------------------|---------------|
| Valor do orçamento      | Número         | -                     | -             |
| Condições de pagamento  | Área de Texto  | -                     | -             |
| Arquivo de proposta     | Arquivo        | Formatos: PDF, DOCX   | -             |

**Comandos:**

| Nome do botão/link    | Atividade/processo de destino             | Tipo   |
|-----------------------|-------------------------------------------|--------|
| Enviar orçamento      | Enviar orçamentos para o cliente (Gerente do Buffet) | default|

### Confirmar com o Restaurante (Cliente)

| Campo                  | Tipo           | Restrições            | Valor Default |
|------------------------|----------------|-----------------------|---------------|
| Restaurante escolhido  | Seleção única  | Obrigatório           | -             |
| Data de confirmação    | Data e Hora    | Obrigatório           | -             |

**Comandos:**

| Nome do botão/link    | Atividade/processo de destino | Tipo   |
|-----------------------|-------------------------------|--------|
| Confirmar             | Finalizar processo            | default|
