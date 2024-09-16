### 3.3.2 Processo 2 – Solicitação de Orçamento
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

![Solicitação de Orçamento](https://github.com/user-attachments/assets/19ee5de3-8293-4392-b0da-43aadb4eb739)


#### Detalhamento das atividades

## Descrição das Propriedades das Atividades do Processo 2


1. **Entrar no site**  
   - **Descrição**: O cliente acessa o site do buffet para iniciar o processo de solicitação de orçamento.  
   - **Propriedades**:
     - Campo: *Link para o site*  
     - Tipo de dado: *Link*
     - Ação: Início do processo
     - Valor default: URL do site

2. **Possui cadastro?**  
   - **Descrição**: O sistema verifica se o cliente já possui um cadastro na plataforma.  
   - **Propriedades**:
     - Campo: *Checkbox de cadastro*
     - Tipo de dado: *Seleção única*
     - Restrições: "Sim" ou "Não"

3. **Realizar login**  
   - **Descrição**: Caso o cliente já tenha um cadastro, ele deve realizar o login para continuar.  
   - **Propriedades**:
     - Campo: *Caixa de texto para e-mail*  
     - Tipo de dado: *Caixa de texto*
     - Restrições: Formato de e-mail
     - Campo: *Caixa de texto para senha*  
     - Tipo de dado: *Caixa de texto*
     - Restrições: Mínimo de 8 caracteres

4. **Realizar cadastro**  
   - **Descrição**: Se o cliente não possui cadastro, ele deve criar uma conta no sistema.  
   - **Propriedades**:
     - Campo: *Nome completo*  
     - Tipo de dado: *Caixa de texto*
     - Restrições: Mínimo de 3 caracteres
     - Campo: *E-mail*  
     - Tipo de dado: *Caixa de texto*
     - Restrições: Formato de e-mail
     - Campo: *Telefone*  
     - Tipo de dado: *Número*
     - Restrições: Apenas números
     - Campo: *Senha*  
     - Tipo de dado: *Caixa de texto*
     - Restrições: Mínimo de 8 caracteres

5. **Escolher um buffet**  
   - **Descrição**: O cliente escolhe um dos buffets disponíveis para solicitar o orçamento.  
   - **Propriedades**:
     - Campo: *Seleção de buffet*  
     - Tipo de dado: *Seleção única*
     - Opções: Lista de buffets disponíveis

6. **Responder formulário de orçamento**  
   - **Descrição**: O cliente preenche um formulário com informações sobre o evento e solicita um orçamento.  
   - **Propriedades**:
     - Campo: *Data do evento*  
     - Tipo de dado: *Data*
     - Restrições: Formato dd-mm-aaaa
     - Campo: *Número de pessoas*  
     - Tipo de dado: *Número*
     - Restrições: Apenas números
     - Campo: *Orçamento*  
     - Tipo de dado: *Caixa de texto*
     - Restrições: Mínimo de 20 caracteres

7. **Entrar em contato com o cliente**  
   - **Descrição**: Após o envio do formulário, o gerente do buffet entra em contato com o cliente para discutir o orçamento.  
   - **Propriedades**:
     - Campo: *Método de contato*  
     - Tipo de dado: *Seleção única*
     - Opções: E-mail, Telefone

8. **Aceitar orçamento?**  
   - **Descrição**: O cliente decide se aceita ou recusa o orçamento oferecido pelo buffet.  
   - **Propriedades**:
     - Campo: *Decisão sobre orçamento*  
     - Tipo de dado: *Seleção única*
     - Opções: Sim, Não

9. **Negar orçamento**  
   - **Descrição**: Caso o cliente recuse o orçamento, o processo é encerrado.  
   - **Propriedades**:
     - Campo: *Mensagem de encerramento*  
     - Tipo de dado: *Caixa de texto*
     - Valor default: Orçamento recusado

10. **Enviar aceitação**  
    - **Descrição**: Se o cliente aceitar o orçamento, uma mensagem de confirmação é enviada.  
    - **Propriedades**:
      - Campo: *Mensagem de confirmação*  
      - Tipo de dado: *Caixa de texto*
      - Valor default: Orçamento aceito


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

**Entrar no site**

| Campo           | Tipo          | Restrições                     | Valor default |
|-----------------|---------------|--------------------------------|---------------|
| login           | Caixa de Texto| Formato de e-mail              |               |
| senha           | Caixa de Texto| Mínimo de 8 caracteres         |               |

| Comandos        | Destino                        | Tipo     |
|-----------------|--------------------------------|----------|
| entrar          | Fim do Processo 1              | default  |
| cadastrar       | Início do processo de cadastro |          |



**Realizar cadastro**

| Campo           | Tipo            | Restrições                     | Valor default |
|-----------------|-----------------|--------------------------------|---------------|
| nome completo   | Caixa de Texto   | Mínimo de 3 caracteres         |               |
| e-mail          | Caixa de Texto   | Formato de e-mail              |               |
| telefone        | Número           | Somente números                |               |
| senha           | Caixa de Texto   | Mínimo de 8 caracteres         |               |

| Comandos        | Destino                        | Tipo     |
|-----------------|--------------------------------|----------|
| cadastrar       | Início do processo de login    | default  |
| cancelar        | Fim do processo                | cancel   |


**Escolher um buffet**
| Campo           | Tipo            | Restrições                     | Valor default |
|-----------------|-----------------|--------------------------------|---------------|
| buffet          | Seleção única    | Lista de buffets disponíveis   |               |

| Comandos        | Destino                        | Tipo     |
|-----------------|--------------------------------|----------|
| selecionar      | Responder formulário de orçamento | default |

**Responder formulário de orçamento**
| Campo           | Tipo            | Restrições                     | Valor default |
|-----------------|-----------------|--------------------------------|---------------|
| data do evento  | Data            | Formato: dd-mm-aaaa            |               |
| número de pessoas | Número         | Somente números                |               |
| orçamento       | Caixa de Texto  | Mínimo de 20 caracteres         |               |

| Comandos        | Destino                        | Tipo     |
|-----------------|--------------------------------|----------|
| enviar          | Entrar em contato com o cliente| default  |


** Entrar em contato com o cliente**
| Campo           | Tipo            | Restrições                     | Valor default |
|-----------------|-----------------|--------------------------------|---------------|
| contato         | Seleção única    | Formato de contato: e-mail/telefone |      |

| Comandos        | Destino                        | Tipo     |
|-----------------|--------------------------------|----------|
| confirmar       | Aceitar orçamento              | default  |
| recusar         | Negar orçamento                | cancel   |

