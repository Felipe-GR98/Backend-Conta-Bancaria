# Backend Sistema de Banco 🏦

Este projeto é uma API REST desenvolvida com **NestJS** para a gestão de contas bancárias. Permite realizar operações de CRUD (Criar, Ler, Atualizar e Apagar) em contas, gerindo dados como saldo, agência e titular.

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando as seguintes tecnologias e bibliotecas:

* **Node.js** & **TypeScript**: Linguagem base.
* **NestJS**: Framework principal.
* **TypeORM**: ORM para interação com a base de dados.
* **MySQL**: Base de dados relacional.
* **Class Validator/Transformer**: Validação de dados.

## ⚙️ Configuração e Ambiente

### Base de Dados (MySQL)
As credenciais de acesso à base de dados estão configuradas da seguinte forma no `app.module.ts`:
* **Host**: `localhost`
* **Porta**: `3306`
* **Utilizador**: `root`
* **Password**: `root`
* **Base de Dados**: `db_conta`
* **Sincronização**: `true` (Cria as tabelas automaticamente).

### Servidor
* **Porta**: `4000` (ou definida via variável de ambiente `PORT`).
* **CORS**: Habilitado.
* **Fuso Horário (Timezone)**: `-3:00`.

## 🚀 Instalação e Execução

1.  **Instalar dependências:**
    ```bash
    npm install
    ```

2.  **Configurar Base de Dados:**
    Certifique-se de que o MySQL está a correr e crie uma base de dados chamada `db_conta`.

3.  **Executar a aplicação:**

    * **Desenvolvimento:**
        ```bash
        npm run start:dev
        ```
    * **Produção:**
        ```bash
        npm run build
        npm run start:prod
        ```
   

## 📚 Documentação da API

### Endpoints de Contas (`/contas`)
Geridos pelo `ContaController`.

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| **GET** | `/contas` | Lista todas as contas. |
| **GET** | `/contas/:id` | Busca uma conta por ID. |
| **GET** | `/contas/nome/:nome` | Busca contas por nome do titular. |
| **POST** | `/contas` | Cria uma nova conta. |
| **PUT** | `/contas` | Atualiza uma conta (envie o ID no corpo). |
| **DELETE**| `/contas/:id` | Remove uma conta. |

### Exemplo de Payload (JSON)
Estrutura baseada na entidade `Conta`:

```json
{
  "agencia": 101,
  "nome": "Maria Souza",
  "saldo": 2500.00,
  "pix": 123456789
}
