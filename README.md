# TaskFlow Microservices

Aplicação de gerenciamento de tarefas construída com **Node.js** e **Express**, dividida em serviços independentes para praticar comunicação entre microsserviços, roteamento centralizado via Gateway e persistência leve em arquivos JSON.

## Arquitetura

O projeto é composto por três módulos independentes que operam em portas distintas:

* **API Gateway (`http://localhost:3000`)**: Ponto de entrada único da aplicação, responsável por encaminhar requisições aos microsserviços e servir a interface web em `public/index.html`.
* **Users Service (`http://localhost:3001`)**: Gerencia cadastro, login e validação de usuários, persistindo dados em `users-service/data/users.json`.
* **Tasks Service (`http://localhost:3002`)**: Gerencia o CRUD de tarefas, validando usuários via requisição HTTP para o `users-service` e salvando os registros em `tasks-service/data/tasks.json`.

## Estrutura do Projeto

```text
taskflow-microservices/
├── gateway/
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── server.js
├── tasks-service/
│   ├── data/
│   │   └── tasks.json
│   ├── package.json
│   └── server.js
├── users-service/
│   ├── data/
│   │   └── users.json
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
