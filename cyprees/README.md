# Testes E2E - Burguer House (Cypress)

## Como usar

1. Extraia esta pasta no seu computador (separada da pasta do site).
2. Abra o terminal dentro da pasta `cypress-burguer-house` e instale as dependências:
   ```bash
   npm install
   ```
3. Certifique-se de que o site **Burguer House** está rodando localmente (por exemplo, com o **Live Server** do VS Code em `http://127.0.0.1:5500`).
   - Se o site estiver em outra URL ou porta, ajuste o `baseUrl` no arquivo `cypress.config.js`.
4. Execute os testes:
   - **Modo visual (interface):**
     ```bash
     npm run cy:open
     ```
   - **Modo terminal (headless):**
     ```bash
     npm run cy:run
     ```
