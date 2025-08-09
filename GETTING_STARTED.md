# 🚀 Guia de Início Rápido - Time B Meeting Scheduler

## ⚡ Início Rápido (5 minutos)

### 1. Executar a Aplicação

**Opção A - Windows (Mais Fácil):**
```bash
# Execute o arquivo batch
start.bat
```

**Opção B - Node.js Direto:**
```bash
node server.js
```

**Opção C - NPM (se disponível):**
```bash
npm install
npm start
```

### 2. Verificar se Funcionou

Abra no navegador: **http://localhost:3000**

Você deve ver:
```json
{
  "message": "Time B Meeting Scheduler API",
  "version": "1.0.0",
  "documentation": "/api-docs",
  "health": "/health"
}
```

### 3. Acessar Documentação

**http://localhost:3000/api-docs**

## 🧪 Teste Rápido da API

### 1. Fazer Login
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"joao.silva@timeb.com","password":"senha123"}'
```

**Resposta esperada:**
```json
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "...",
      "name": "João Silva",
      "email": "joao.silva@timeb.com"
    },
    "expiresIn": "8h"
  }
}
```

### 2. Listar Salas (use o token recebido)
```bash
curl -X GET http://localhost:3000/api/v1/rooms \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

### 3. Criar Reserva
```bash
curl -X POST http://localhost:3000/api/v1/bookings \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": "ID_DA_SALA_AQUI",
    "start": "2024-12-20T09:00:00.000Z",
    "end": "2024-12-20T11:00:00.000Z",
    "title": "Minha Primeira Reunião",
    "attendees": ["maria.santos@timeb.com"]
  }'
```

## 👥 Usuários Disponíveis

| Email | Senha | Nome |
|-------|-------|------|
| joao.silva@timeb.com | senha123 | João Silva |
| maria.santos@timeb.com | senha123 | Maria Santos |
| pedro.oliveira@timeb.com | senha123 | Pedro Oliveira |
| ana.costa@timeb.com | senha123 | Ana Costa |
| carlos.ferreira@timeb.com | senha123 | Carlos Ferreira |

## 🏢 Salas Disponíveis

- **Sala Alpha** - 15 pessoas
- **Sala Beta** - 20 pessoas  
- **Sala Gamma** - 12 pessoas
- **Sala Delta** - 25 pessoas
- **Sala Epsilon** - 10 pessoas
- **Sala Zeta** - 30 pessoas
- **Sala Eta** - 18 pessoas
- **Sala Theta** - 14 pessoas

## 📱 Endpoints Principais

### Autenticação
- `POST /api/v1/auth/login` - Login
- `GET /api/v1/auth/me` - Perfil do usuário

### Salas
- `GET /api/v1/rooms` - Listar salas
- `GET /api/v1/rooms/{id}/availability` - Verificar disponibilidade

### Reservas
- `POST /api/v1/bookings` - Criar reserva
- `GET /api/v1/bookings` - Listar reservas
- `GET /api/v1/bookings/{id}` - Detalhes da reserva
- `DELETE /api/v1/bookings/{id}` - Cancelar reserva

### Check-in/Check-out
- `POST /api/v1/bookings/{id}/checkin` - Fazer check-in
- `POST /api/v1/bookings/{id}/checkout` - Fazer check-out

### Administração
- `GET /api/v1/admin/stats` - Estatísticas
- `GET /api/v1/admin/health` - Status do sistema

## 🔧 Cenários de Teste

### Cenário 1: Login com Email Externo (Deve Falhar)
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"externo@gmail.com","password":"senha123"}'
```
**Resultado esperado:** `403 Forbidden - Acesso restrito a funcionários`

### Cenário 2: Reserva com Duração > 2h (Deve Falhar)
```bash
curl -X POST http://localhost:3000/api/v1/bookings \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "roomId": "ID_SALA",
    "start": "2024-12-20T09:00:00.000Z",
    "end": "2024-12-20T12:00:00.000Z",
    "title": "Reunião Longa"
  }'
```
**Resultado esperado:** `400 Bad Request - Duração máxima de 2 horas`

### Cenário 3: Conflito de Horário
1. Crie uma reserva
2. Tente criar outra no mesmo horário e sala
**Resultado esperado:** `409 Conflict - Horário ocupado/bloqueado`

### Cenário 4: Check-in com Token Inválido
```bash
curl -X POST http://localhost:3000/api/v1/bookings/{id}/checkin \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"token":"token-invalido"}'
```
**Resultado esperado:** `401 Unauthorized - Token de check-in inválido`

## 🎯 Fluxo Completo de Uso

1. **Login** → Obter token JWT
2. **Listar Salas** → Escolher sala adequada
3. **Verificar Disponibilidade** → Confirmar horário livre
4. **Criar Reserva** → Agendar reunião
5. **Check-in** → Iniciar reunião (no horário)
6. **Check-out** → Finalizar reunião

## 🚨 Troubleshooting

### Servidor não inicia
- Verifique se a porta 3000 está livre
- Verifique se o Node.js está instalado

### Erro 403 em todas as requisições
- Verifique se está usando email @timeb.com
- Verifique se o token JWT está no header Authorization

### Erro 401 - Token inválido
- Token pode ter expirado (8h de validade)
- Faça login novamente

### Erro de módulo não encontrado
- Execute: `npm install` (se possível)
- Verifique se todos os arquivos estão presentes

## 📞 Links Úteis

- **API Base:** http://localhost:3000
- **Documentação:** http://localhost:3000/api-docs
- **Health Check:** http://localhost:3000/health
- **Admin Stats:** http://localhost:3000/api/v1/admin/stats

## 🎉 Pronto para Usar!

A aplicação está completamente funcional e implementa todos os cenários Gherkin especificados:

✅ **Acesso e Permissões**
- Apenas funcionários @timeb.com
- Permissões iguais para todos

✅ **Salas**
- Capacidade 10-30 pessoas
- Total 3-19 salas (8 configuradas)

✅ **Reservas**
- Duração máxima 2h
- Verificação de conflitos
- Check-in/check-out

✅ **No-Show**
- Tolerância de 10 minutos
- Cancelamento automático

Boa reunião! 🤝
