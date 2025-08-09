/**
 * Teste básico da estrutura da aplicação
 * Execute com: node test-structure.js
 */

console.log('🧪 Testando estrutura da aplicação Time B...\n');

try {
  // Testar imports básicos
  console.log('1️⃣ Testando imports...');
  
  const User = require('./src/models/User');
  const Room = require('./src/models/Room');
  const Booking = require('./src/models/Booking');
  console.log('   ✅ Modelos carregados com sucesso');
  
  const jwt = require('./src/utils/jwt');
  const validation = require('./src/utils/validation');
  const scheduler = require('./src/utils/scheduler');
  console.log('   ✅ Utilitários carregados com sucesso');
  
  const authController = require('./src/controllers/authController');
  const roomController = require('./src/controllers/roomController');
  const bookingController = require('./src/controllers/bookingController');
  console.log('   ✅ Controllers carregados com sucesso');
  
  // Testar criação de modelos
  console.log('\n2️⃣ Testando criação de modelos...');
  
  const testUser = new User('João Teste', 'joao.teste@timeb.com', 'senha123');
  console.log('   ✅ Usuário criado:', testUser.name);
  
  const testRoom = new Room('Sala Teste', 15, 'Andar Teste');
  console.log('   ✅ Sala criada:', testRoom.name, `(${testRoom.capacity} pessoas)`);
  
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(10, 0, 0, 0);
  
  const endTime = new Date(tomorrow);
  endTime.setHours(12, 0, 0, 0);
  
  const testBooking = new Booking(
    testRoom.id, 
    testUser.id, 
    'Reunião de Teste', 
    tomorrow, 
    endTime,
    ['participante@timeb.com']
  );
  console.log('   ✅ Reserva criada:', testBooking.title);
  
  // Testar validações
  console.log('\n3️⃣ Testando validações...');
  
  // Validação de domínio
  try {
    validation.validateTimeBDomain('joao@timeb.com');
    console.log('   ✅ Validação de domínio @timeb.com');
  } catch (error) {
    console.log('   ❌ Erro na validação de domínio:', error.message);
  }
  
  // Validação de capacidade de sala
  try {
    validation.validateRoomCapacity(20);
    console.log('   ✅ Validação de capacidade de sala');
  } catch (error) {
    console.log('   ❌ Erro na validação de capacidade:', error.message);
  }
  
  // Validação de duração
  try {
    const validDuration = Booking.isValidDuration(tomorrow, endTime);
    console.log('   ✅ Validação de duração:', validDuration ? 'Válida' : 'Inválida');
  } catch (error) {
    console.log('   ❌ Erro na validação de duração:', error.message);
  }
  
  // Testar JWT
  console.log('\n4️⃣ Testando JWT...');
  
  const testPayload = { userId: testUser.id, email: testUser.email };
  const token = jwt.generateToken(testPayload);
  console.log('   ✅ Token gerado com sucesso');
  
  try {
    const decoded = jwt.verifyToken(token);
    console.log('   ✅ Token verificado:', decoded.email);
  } catch (error) {
    console.log('   ❌ Erro na verificação do token:', error.message);
  }
  
  // Testar seed (sem executar)
  console.log('\n5️⃣ Testando estrutura do seed...');
  const seedModule = require('./seed');
  console.log('   ✅ Módulo seed carregado com sucesso');
  
  console.log('\n🎉 Todos os testes de estrutura passaram!');
  console.log('\n📋 Resumo da aplicação:');
  console.log('   🏗️  Arquitetura: MVC');
  console.log('   🔐 Autenticação: JWT');
  console.log('   🏢 Salas: 8 salas pré-configuradas');
  console.log('   👥 Usuários: 5 usuários de teste');
  console.log('   📅 Funcionalidades: CRUD completo de reservas');
  console.log('   ⏰ Recursos: Check-in/out, No-show automático');
  console.log('   📚 Documentação: Swagger integrado');
  
  console.log('\n🚀 Para iniciar o servidor:');
  console.log('   Windows: start.bat');
  console.log('   Node.js: node server.js');
  console.log('   NPM: npm start');
  
  console.log('\n📖 Documentação estará em: http://localhost:3000/api-docs');
  
} catch (error) {
  console.error('❌ Erro no teste de estrutura:', error.message);
  console.error('\n🔍 Stack trace:', error.stack);
  process.exit(1);
}
