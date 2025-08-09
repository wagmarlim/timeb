const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Room = require('./src/models/Room');

// Armazenamento em memória
global.users = [];
global.rooms = [];
global.bookings = [];

// Função para criar hash da senha
async function hashPassword(password) {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

// Função para inicializar dados
async function seedData() {
  console.log('🌱 Inicializando dados do sistema...');

  // Criar 5 usuários da empresa Time B
  const userData = [
    { name: 'João Silva', email: 'joao.silva@timeb.com', password: 'senha123' },
    { name: 'Maria Santos', email: 'maria.santos@timeb.com', password: 'senha123' },
    { name: 'Pedro Oliveira', email: 'pedro.oliveira@timeb.com', password: 'senha123' },
    { name: 'Ana Costa', email: 'ana.costa@timeb.com', password: 'senha123' },
    { name: 'Carlos Ferreira', email: 'carlos.ferreira@timeb.com', password: 'senha123' }
  ];

  // Criar usuários com senhas criptografadas
  for (const data of userData) {
    const hashedPassword = await hashPassword(data.password);
    const user = new User(data.name, data.email, hashedPassword);
    global.users.push(user);
  }

  // Criar salas de reunião (entre 3 e 19 salas, capacidade entre 10 e 30)
  const roomsData = [
    { name: 'Sala Alpha', capacity: 15, location: '1º Andar - Ala Norte', equipment: ['Projetor', 'TV 55"', 'Quadro branco'] },
    { name: 'Sala Beta', capacity: 20, location: '1º Andar - Ala Sul', equipment: ['Projetor', 'Sistema de som', 'Webcam'] },
    { name: 'Sala Gamma', capacity: 12, location: '2º Andar - Ala Norte', equipment: ['TV 42"', 'Quadro branco'] },
    { name: 'Sala Delta', capacity: 25, location: '2º Andar - Ala Sul', equipment: ['Projetor', 'TV 65"', 'Sistema de videoconferência'] },
    { name: 'Sala Epsilon', capacity: 10, location: '3º Andar - Centro', equipment: ['TV 32"', 'Quadro branco'] },
    { name: 'Sala Zeta', capacity: 30, location: '3º Andar - Ala Norte', equipment: ['Projetor', 'Sistema de som', 'Microfones', 'TV 75"'] },
    { name: 'Sala Eta', capacity: 18, location: '1º Andar - Centro', equipment: ['Projetor', 'Quadro branco', 'Webcam'] },
    { name: 'Sala Theta', capacity: 14, location: '2º Andar - Centro', equipment: ['TV 50"', 'Sistema de som'] }
  ];

  // Criar salas
  roomsData.forEach(data => {
    const room = new Room(data.name, data.capacity, data.location, data.equipment);
    global.rooms.push(room);
  });

  console.log(`✅ ${global.users.length} usuários criados`);
  console.log(`✅ ${global.rooms.length} salas criadas`);
  console.log('🎉 Dados inicializados com sucesso!');
  
  // Exibir informações dos usuários criados
  console.log('\n👥 Usuários criados:');
  global.users.forEach(user => {
    console.log(`  - ${user.name} (${user.email})`);
  });

  // Exibir informações das salas criadas
  console.log('\n🏢 Salas criadas:');
  global.rooms.forEach(room => {
    console.log(`  - ${room.name} - Capacidade: ${room.capacity} pessoas - ${room.location}`);
  });

  console.log('\n📝 Credenciais de teste:');
  console.log('  Email: joao.silva@timeb.com');
  console.log('  Senha: senha123');
  console.log('\n🚀 Use estas credenciais para fazer login na API');
}

// Função para buscar usuário por email
function findUserByEmail(email) {
  return global.users.find(user => user.email === email);
}

// Função para buscar usuário por ID
function findUserById(id) {
  return global.users.find(user => user.id === id);
}

// Função para buscar sala por ID
function findRoomById(id) {
  return global.rooms.find(room => room.id === id);
}

// Função para buscar reserva por ID
function findBookingById(id) {
  return global.bookings.find(booking => booking.id === id);
}

// Função para obter todas as reservas de uma sala
function getBookingsByRoom(roomId) {
  return global.bookings.filter(booking => booking.roomId === roomId);
}

// Função para obter todas as reservas de um usuário
function getBookingsByUser(userId) {
  return global.bookings.filter(booking => booking.organizerId === userId);
}

// Função para verificar disponibilidade de sala
function isRoomAvailable(roomId, start, end, excludeBookingId = null) {
  const roomBookings = global.bookings.filter(booking => 
    booking.roomId === roomId && 
    booking.status !== 'cancelled' && 
    booking.status !== 'no_show' &&
    booking.id !== excludeBookingId
  );

  const startTime = new Date(start);
  const endTime = new Date(end);

  return !roomBookings.some(booking => {
    const bookingStart = new Date(booking.start);
    const bookingEnd = new Date(booking.end);
    return startTime < bookingEnd && endTime > bookingStart;
  });
}

// Função para verificar disponibilidade do organizador
function isOrganizerAvailable(organizerId, start, end, excludeBookingId = null) {
  const organizerBookings = global.bookings.filter(booking => 
    booking.organizerId === organizerId && 
    booking.status !== 'cancelled' && 
    booking.status !== 'no_show' &&
    booking.id !== excludeBookingId
  );

  const startTime = new Date(start);
  const endTime = new Date(end);

  return !organizerBookings.some(booking => {
    const bookingStart = new Date(booking.start);
    const bookingEnd = new Date(booking.end);
    return startTime < bookingEnd && endTime > bookingStart;
  });
}

// Exportar funções utilitárias
module.exports = {
  seedData,
  findUserByEmail,
  findUserById,
  findRoomById,
  findBookingById,
  getBookingsByRoom,
  getBookingsByUser,
  isRoomAvailable,
  isOrganizerAvailable
};

// Inicializar dados quando o módulo for carregado
seedData().catch(console.error);
