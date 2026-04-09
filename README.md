# PjBL

Sistema WEB desenvolvido em React, Node.js e MySQL que permite a realização de operações CRUD em um banco de dados de usuários.



# Estrutura do Projeto
├── InicializarBanco.sql (Script SQL para estruturar e popular o banco)  
├── App/  
│   ├── API/ (Backend em Node.js)              
│   └── frontend/ (Frontend em React)         



# Passos para configuração

### 1. Crie e selecione o banco de dados no MySQL Workbench.
   ```
   CREATE DATABASE banco;
   USE banco;
   ```

### 2. Importe o script SQL fornecido ([`InicializarBanco.sql`](./InicializarBanco.sql)) para criar a estrutura e inserir os dados de teste no banco de dados.
<br>

### 3. Crie o usuário que será utilizado pela API para acessar o banco de dados e substitua todas as ocorrências de `usuario` e `senha` por o que quiser utilizar.
   ```
   CREATE USER 'usuario'@'localhost' IDENTIFIED WITH mysql_native_password BY 'senha';
   GRANT ALL PRIVILEGES ON banco.* TO 'usuario'@'localhost';
   FLUSH PRIVILEGES;
   ```

### 4. Abra o arquivo ([`index.js`](./App/API/index.js)) da API e substitua os campos `user` e `password` na linha de código abaixo (linha 9 no arquivo) pelos que você escolheu no passo anterior.
   ```
   const db = mysql.createConnection({
    host: "localhost",
    user: "usuario",
    password: "senha",
    database: "banco"
   });
   ```

### 5. Abra um terminal na pasta `API` e execute os seguintes comandos: `npm install` e `npm start`.
<br>

### 6. Abra outro terminal na pasta `frontend` e execute os seguintes comandos: `npm install` e `npm start`.
<br>

### 7. Agora o sistema é acessível pelo link `localhost:3000`



# Uso do sistema

- A página inicial do sistema (acessível pelo link `localhost:3000`), contém a listagem dos usuários, onde é possível visualizar informações básicas de cada usuário.

- Ao clicar no botão adicionar no canto superior direito da lista, você é redirecionado para uma página a qual permite a inserção de um novo usuário na base de dados.

- O botão com um ícone de informação disponível em cada card da lista leva a uma página contendo todas as informações do respectivo usuário.

- Clicando no botão com ícone de lápis e papel, você é redirecionado à página de edição das informações daquele usuário.

- O botão com ícone de lixeira disponível em cada card remove aquele usuário do banco de dados.
