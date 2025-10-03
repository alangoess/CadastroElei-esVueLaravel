1️⃣ Backend (Laravel)

Para rodar o Laravel:

PHP >= 8.1

Composer (para instalar dependências do Laravel)

composer install

criar um .env - pegar os dados do .env.example e colar na pagina

Banco de dados usado (MySQL)

Comandos que a pessoa precisará rodar:

composer install       # instala dependências do Laravel
php artisan migrate    # cria tabelas no banco (se não houver dados pré-populados)
php artisan serve      # inicia o backend

------------------------------------------------------------------------------------------------

💡 Resumo rápido para testar a aplicação pronta:

Instalar PHP + Composer + banco de dados

Instalar Node.js + npm

Rodar composer install e php artisan serve

Rodar npm install e npm run dev

Abrir o frontend no navegador e testar

--------------------------------------------------------------------------------------------------
Para rodar o frontend:

Node.js >= 18

npm ou yarn

Comandos que a pessoa precisará rodar:

npm install        # instala dependências do Vue
npm run dev        # inicia o frontend


URL padrão do frontend: http://localhost:5173

URL padrão do backend: http://127.0.0.1:8000

O frontend vai consumir a API do Laravel via fetch ou Axios.

----------------------------------------------------------------------------------------------------------
💡 Resumo rápido para testar a aplicação pronta:

Instalar PHP + Composer + banco de dados

Instalar Node.js + npm

Rodar composer install e php artisan serve

Rodar npm install e npm run dev

Abrir o frontend no navegador e testar
