# 📋 Desafio 1.1 — O que é um Projeto de Software?

### 1. Projeto de Software x Script/Código isolado

Um projeto de software envolve planejamento, desenvolvimento, testes e entrega de uma solução completa. Já um script ou código isolado normalmente serve para realizar uma tarefa específica.

### 2. Ciclo de Vida Básico

**Levantamento de Requisitos / Escopo:** entender o que o cliente precisa e definir o que será feito no projeto.

**Desenvolvimento / Codificação:** criar o software por meio da programação.

**Testes / Qualidade:** verificar se o sistema funciona corretamente e corrigir possíveis erros.

**Entrega / Implantação:** colocar o software em funcionamento para que os usuários possam utilizá-lo.

### 3. Importância do Escopo para a NovaWeb Studio

Definir o escopo antes de começar evita mudanças durante o desenvolvimento. Isso reduz retrabalho, ajuda a equipe a se organizar e evita atrasos na entrega do software.


# O que é uma EAP (Estrutura Analítica de Projeto) simplificada para desenvolvimento de software e qual a diferença entre uma EAP e uma lista de tarefas?

Uma EAP (Estrutura Analítica do Projeto) simplificada para desenvolvimento de software é uma forma de dividir o projeto em partes menores e organizadas, como planejamento, desenvolvimento, testes e documentação.

A diferença é que a EAP mostra a estrutura e as etapas do projeto, enquanto uma lista de tarefas apenas relaciona atividades que precisam ser feitas, sem necessariamente mostrar como elas se organizam dentro do projeto.

# pesquisa Aula 06
# Documentação do Projeto

## 1. Introdução

Este documento apresenta as pesquisas realizadas para a organização e documentação inicial do Projeto 01. O objetivo é preparar o projeto para a próxima etapa de desenvolvimento, deixando o repositório organizado, documentado e pronto para receber a codificação HTML.

De acordo com as orientações da atividade, o projeto deve possuir um README.md estruturado, a documentação da EAP e do cronograma, os wireframes desenvolvidos e uma estrutura de pastas organizada.

---

## 2. O que é Markdown?

Markdown é uma linguagem de marcação utilizada para formatar textos de maneira simples. No GitHub, ela é utilizada em arquivos `.md`, como o `README.md`, permitindo organizar títulos, textos, listas, tabelas, links, imagens e códigos.

O GitHub utiliza uma versão do Markdown chamada GitHub Flavored Markdown, que possui recursos adicionais para facilitar a documentação dos projetos.

### Principais elementos utilizados

Para criar títulos, utilizamos o símbolo `#`. Quanto mais símbolos forem utilizados, menor será o nível do título.

```markdown
# Título principal

## Título secundário

### Subtítulo
```

Para criar textos em negrito:

```markdown
**texto em negrito**
```

Para criar listas:

```markdown
- Item 1
- Item 2
- Item 3
```

O Markdown também permite criar tabelas, links, imagens e outros elementos necessários para a documentação do projeto.

---

## 3. Como criar tabelas em Markdown

As tabelas em Markdown são utilizadas para organizar informações de forma visual. Neste projeto, elas serão utilizadas principalmente para apresentar a EAP e o cronograma.

Exemplo:

```markdown
| Código | Atividade | Descrição |
|---|---|---|
| 1 | Planejamento | Definição do projeto |
| 2 | Design | Criação dos wireframes |
| 3 | Desenvolvimento | Implementação do sistema |
```

O resultado será apresentado no GitHub como uma tabela organizada.

A utilização de tabelas atende à orientação da atividade, que solicita que a EAP e o cronograma sejam apresentados em formato de tabela no README.md.

---

## 4. Como adicionar links no Markdown

Os links são importantes para permitir que o usuário navegue entre os arquivos do projeto.

A estrutura básica de um link em Markdown é:

```markdown
[Texto do link](caminho-do-arquivo)
```

Exemplo:

```markdown
[Visualizar Wireframe](docs/wireframes/wireframe-01.png)
```

No projeto, os links serão utilizados para facilitar o acesso aos wireframes e aos documentos relacionados.

O GitHub possui suporte a links relativos dentro dos repositórios, o que permite criar atalhos para arquivos e pastas do próprio projeto.

---

## 5. Como adicionar imagens

As imagens também podem ser adicionadas utilizando Markdown.

A estrutura básica é:

```markdown
![Descrição da imagem](caminho-da-imagem)
```

Exemplo:

```markdown
![Wireframe da tela inicial](docs/wireframes/tela-inicial.png)
```

Os wireframes desenvolvidos para o projeto serão armazenados em uma pasta específica e poderão ser acessados ou visualizados por meio do README.md.

A orientação do SENAI determina que os wireframes sejam adicionados ao projeto e vinculados ao README.md.

---

## 6. O que é um README.md?

O `README.md` é o principal arquivo de documentação de um projeto no GitHub. Ele serve para apresentar informações importantes sobre o projeto e facilitar o entendimento da sua estrutura.

Neste projeto, o README.md será utilizado para apresentar:

* Nome do projeto;
* Descrição;
* Objetivos;
* EAP;
* Cronograma;
* Estrutura de pastas;
* Wireframes;
* Tecnologias utilizadas;
* Informações da equipe.

O GitHub recomenda o uso de README para apresentar e explicar um projeto armazenado em um repositório.

---

## 7. Estrutura de pastas do projeto

A organização das pastas é importante para manter os arquivos separados de acordo com sua função.

A estrutura inicial proposta para o projeto é:

```text
projeto/
│
├── README.md
│
├── docs/
│   └── wireframes/
│
├── src/
│   ├── css/
│   ├── js/
│   └── pages/
│
└── assets/
    └── images/
```

### Função das pastas

| Pasta              | Função                                       |
| ------------------ | -------------------------------------------- |
| `docs/`            | Armazenar documentos relacionados ao projeto |
| `docs/wireframes/` | Armazenar os wireframes                      |
| `src/`             | Armazenar os arquivos principais do sistema  |
| `src/css/`         | Arquivos de estilos CSS                      |
| `src/js/`          | Arquivos JavaScript                          |
| `src/pages/`       | Páginas adicionais do sistema                |
| `assets/`          | Recursos utilizados pelo projeto             |
| `assets/images/`   | Imagens utilizadas no sistema                |

Essa estrutura deixa o projeto preparado para receber a codificação das próximas etapas.

---

## 8. O que é o GitHub?

O GitHub é uma plataforma utilizada para armazenar, organizar e compartilhar projetos de software. Um repositório funciona como um espaço onde ficam os arquivos do projeto e o histórico das alterações realizadas.

O repositório pode ser público ou privado, de acordo com a necessidade do projeto.

Para esta atividade, o repositório será utilizado para armazenar a documentação, os wireframes e a estrutura inicial do projeto.

---

## 9. Como criar um repositório no GitHub

Para criar um repositório, é necessário acessar o GitHub e selecionar a opção de criação de um novo repositório.

As etapas principais são:

1. Acessar o GitHub;
2. Selecionar **New repository**;
3. Informar o nome do projeto;
4. Adicionar uma descrição;
5. Definir se o repositório será público ou privado;
6. Adicionar o arquivo `README.md`;
7. Criar o repositório.

Essas são as etapas indicadas na documentação oficial do GitHub para criação de um novo repositório.

---

## 10. O que é Git?

Git é um sistema de controle de versão utilizado para acompanhar as alterações realizadas nos arquivos de um projeto.

Ele permite registrar alterações por meio de commits e sincronizar os arquivos de um projeto local com um repositório remoto, como o GitHub.

Alguns comandos básicos utilizados são:

```bash
git init
```

Inicializa um repositório Git local.

```bash
git add .
```

Adiciona as alterações para serem incluídas no próximo commit.

```bash
git commit -m "mensagem"
```

Registra as alterações no histórico do projeto.

```bash
git push
```

Envia as alterações do repositório local para o repositório remoto.

A documentação oficial do GitHub apresenta `git add`, `git commit` e `git push` como comandos utilizados para adicionar, registrar e enviar alterações para um repositório.

---

## 11. Organização dos Wireframes

Os wireframes desenvolvidos durante o projeto serão armazenados dentro da pasta:

```text
docs/
└── wireframes/
```

Exemplo:

```text
docs/
└── wireframes/
    ├── tela-inicial.png
    ├── tela-login.png
    ├── tela-produtos.png
    └── tela-contato.png
```

Essa organização permite encontrar facilmente as representações visuais das telas antes do início da codificação.

---

## 12. EAP

A Estrutura Analítica do Projeto (EAP) é utilizada para dividir o projeto em partes menores e facilitar sua organização.

### Exemplo de EAP

| Código | Etapa           | Atividade                          |
| ------ | --------------- | ---------------------------------- |
| 1      | Planejamento    | Definição do projeto               |
| 1.1    | Requisitos      | Levantamento dos requisitos        |
| 1.2    | Escopo          | Definição do que será desenvolvido |
| 2      | Design          | Planejamento visual                |
| 2.1    | Wireframes      | Criação das telas                  |
| 2.2    | Interface       | Definição dos elementos visuais    |
| 3      | Desenvolvimento | Implementação do sistema           |
| 3.1    | HTML            | Estrutura das páginas              |
| 3.2    | CSS             | Estilização das páginas            |
| 3.3    | JavaScript      | Implementação das interações       |
| 4      | Testes          | Verificação do sistema             |
| 4.1    | Navegação       | Teste dos links e páginas          |
| 4.2    | Correções       | Ajustes dos problemas encontrados  |
| 5      | Entrega         | Finalização do projeto             |
| 5.1    | Documentação    | Organização do README              |
| 5.2    | GitHub          | Publicação do projeto              |

**Observação:** esta EAP deve ser substituída pela EAP oficial do projeto caso o grupo já tenha elaborado uma anteriormente.

---

## 13. Cronograma

O cronograma apresenta a organização das atividades ao longo do desenvolvimento do projeto.

### Exemplo de cronograma

| Etapa | Atividade                      | Período  |
| ----- | ------------------------------ | -------- |
| 1     | Planejamento                   | Semana 1 |
| 2     | Levantamento de requisitos     | Semana 1 |
| 3     | Desenvolvimento dos wireframes | Semana 2 |
| 4     | Organização do repositório     | Semana 2 |
| 5     | Desenvolvimento HTML           | Semana 3 |
| 6     | Desenvolvimento CSS            | Semana 3 |
| 7     | Desenvolvimento JavaScript     | Semana 4 |
| 8     | Testes e correções             | Semana 4 |
| 9     | Documentação e entrega         | Semana 5 |

**Observação:** as datas devem ser ajustadas de acordo com o cronograma definido pela equipe.

---

## 14. Resultado das pesquisas

As pesquisas realizadas permitiram compreender como organizar a documentação e a estrutura inicial do projeto.

Foi possível identificar que:

* O Markdown facilita a criação de documentação no GitHub;
* O README.md funciona como documento principal de apresentação do projeto;
* As tabelas Markdown podem ser utilizadas para organizar a EAP e o cronograma;
* Links e imagens podem ser utilizados para facilitar o acesso aos wireframes;
* A organização das pastas facilita a manutenção e o desenvolvimento do sistema;
* O Git permite controlar as versões dos arquivos;
* O GitHub permite armazenar e compartilhar o repositório do projeto.

Esses conhecimentos serão utilizados para finalizar a documentação do Projeto 01 e preparar sua estrutura para a próxima etapa de desenvolvimento.

---

## 15. Referências

* GitHub Docs. **Sintaxe básica de escrita e formatação**. Disponível na documentação oficial do GitHub.
* GitHub Docs. **Criar um repositório**. Documentação oficial do GitHub.
* GitHub Docs. **Adicionar um arquivo a um repositório**. Documentação oficial do GitHub.
* Material didático do SENAI. **Plano de Aula: Laboratório Integrado de Fechamento do Projeto 01**.

---

## 16. Status do Projeto

🚧 Projeto em fase de organização e preparação para a codificação HTML.

O repositório será mantido organizado para receber os arquivos e códigos das próximas etapas do desenvolvimento.

#
# Aula 01 — Introdução à Web e Linguagens de Marcação

## Parte 1 — Engenharia Reversa de Sintaxe

### 1. Qual dos trechos foca estritamente na semântica personalizada de dados?

O **Trecho C (XML)**.

O XML permite criar tags personalizadas para organizar, transportar e armazenar dados. Ele não tem como objetivo principal definir como essas informações serão exibidas visualmente na tela.

### 2. Pensando em produtividade para documentar um código no repositório, qual sintaxe é mais eficiente e limpa?

O **Markdown**.

O Markdown possui uma sintaxe simples, leve e fácil de escrever. É muito utilizado para documentação técnica e arquivos `README.md`, principalmente em plataformas como GitHub e GitLab.

### 3. Se fosse necessário criar a página principal de uma loja virtual, qual opção seria obrigatoriamente a base estrutural?

O **HTML5**.

O HTML5 é responsável pela estrutura das páginas Web, organizando elementos como títulos, parágrafos, seções, imagens, menus e outros conteúdos.

---

# Parte 2 — Auditoria de Infraestrutura Real

## 1. Consulta de Valores de Mercado

O valor para registrar um domínio `.com.br` no Registro.br é de **R$ 40,00 por 1 ano**.

Existe desconto para períodos maiores. Para **5 anos**, o valor é de **R$ 184,00**, enquanto pagar cinco anos separadamente custaria R$ 200,00. Portanto, existe uma economia de R$ 16,00 no registro de 5 anos.

## 2. Rastreamento de IP — DNS na prática

Foi utilizado o comando:

```bash
ping senai.br
```

O endereço IPv4 atualmente associado ao domínio `senai.br` é:

**191.233.16.218**

Esse endereço corresponde ao registro IPv4 (registro A) atualmente publicado para `senai.br`.

## 3. Ferramenta Whois

Domínio pesquisado:

**globo.com.br**
186.192.83.5

### Informações encontradas:

* **Entidade/Empresa:** Globo Comunicação e Participações S.A.
* **Data de criação:** 25/10/1996
* **Data de expiração:** 25/10/2029
* **Servidor DNS 1:** `ns01.oghost.com.br`
* **Servidor DNS 2:** `ns02.oghost.com.br`
* **Servidor DNS 3:** `ns03.oghost.com.br`
* **Servidor DNS 4:** `ns04.oghost.com.br`

Os dados de Whois/RDAP consultados mostram a empresa titular, as datas de registro e expiração e os quatro servidores DNS responsáveis pelo domínio.

---

# Conclusão

Nesta atividade foi possível compreender as diferenças entre HTML, XML e Markdown e identificar a finalidade de cada linguagem de marcação. Também foi possível entender, na prática, a relação entre domínio, DNS, endereço IP e servidores DNS.

A utilização do comando `ping` mostrou como um nome de domínio pode ser relacionado a um endereço IPv4, enquanto a consulta Whois permitiu analisar informações de registro e infraestrutura de um domínio real.
