@echo off
echo Iniciando Time B Meeting Scheduler...
echo.

REM Verificar se o Node.js está instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js não encontrado!
    echo Por favor, instale o Node.js: https://nodejs.org
    pause
    exit /b 1
)

REM Verificar se as dependências estão instaladas
if not exist "node_modules" (
    echo 📦 Instalando dependências...
    call npm install
    if errorlevel 1 (
        echo ❌ Erro ao instalar dependências
        pause
        exit /b 1
    )
)

echo 🚀 Iniciando servidor...
echo.
echo 📚 Documentação: http://localhost:3000/api-docs
echo ❤️  Health Check: http://localhost:3000/health
echo.
echo Pressione Ctrl+C para parar o servidor
echo.

node server.js
