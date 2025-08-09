/**
 * Script para instalar dependências usando Node.js puro
 * Execute com: node install-deps.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('📦 Time B Meeting Scheduler - Instalador de Dependências\n');

try {
  // Verificar se package.json existe
  if (!fs.existsSync('package.json')) {
    console.error('❌ package.json não encontrado!');
    process.exit(1);
  }

  console.log('📋 Lendo package.json...');
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const dependencies = Object.keys(packageJson.dependencies || {});
  const devDependencies = Object.keys(packageJson.devDependencies || {});

  console.log(`📦 Dependências a instalar: ${dependencies.length + devDependencies.length}`);
  console.log('   Principais:', dependencies.join(', '));
  if (devDependencies.length > 0) {
    console.log('   Desenvolvimento:', devDependencies.join(', '));
  }

  // Verificar se node_modules já existe
  if (fs.existsSync('node_modules')) {
    console.log('📁 node_modules já existe. Removendo...');
    try {
      fs.rmSync('node_modules', { recursive: true, force: true });
      console.log('✅ node_modules removido');
    } catch (error) {
      console.log('⚠️  Não foi possível remover node_modules:', error.message);
    }
  }

  console.log('\n🔧 Instalando dependências...');
  console.log('   (Isso pode levar alguns minutos)\n');

  // Tentar diferentes métodos de instalação
  const installCommands = [
    'npm install --no-optional --no-audit --no-fund',
    'npm install --legacy-peer-deps',
    'npm install'
  ];

  let success = false;
  for (const command of installCommands) {
    try {
      console.log(`⏳ Tentando: ${command}`);
      execSync(command, { 
        stdio: 'inherit',
        timeout: 300000 // 5 minutos
      });
      success = true;
      break;
    } catch (error) {
      console.log(`❌ Falhou: ${error.message}`);
      if (installCommands.indexOf(command) < installCommands.length - 1) {
        console.log('🔄 Tentando próximo método...\n');
      }
    }
  }

  if (!success) {
    throw new Error('Todos os métodos de instalação falharam');
  }

  // Verificar se as dependências foram instaladas
  console.log('\n🔍 Verificando instalação...');
  
  const criticalDeps = ['express', 'jsonwebtoken', 'bcryptjs', 'uuid'];
  const missing = [];
  
  for (const dep of criticalDeps) {
    try {
      require.resolve(dep);
      console.log(`   ✅ ${dep}`);
    } catch {
      missing.push(dep);
      console.log(`   ❌ ${dep}`);
    }
  }

  if (missing.length > 0) {
    console.log(`\n⚠️  Dependências faltando: ${missing.join(', ')}`);
    console.log('💡 Tente executar manualmente: npm install ' + missing.join(' '));
  } else {
    console.log('\n🎉 Todas as dependências instaladas com sucesso!');
  }

  // Testar se a aplicação pode ser carregada
  console.log('\n🧪 Testando estrutura da aplicação...');
  try {
    require('./test-structure.js');
  } catch (error) {
    console.log('⚠️  Teste de estrutura falhou:', error.message);
    console.log('   Mas isso pode ser normal se algumas dependências estiverem faltando');
  }

  console.log('\n🚀 Próximos passos:');
  console.log('   1. Execute: node server.js');
  console.log('   2. Acesse: http://localhost:3000');
  console.log('   3. Documentação: http://localhost:3000/api-docs');
  console.log('\n📚 Consulte GETTING_STARTED.md para mais informações');

} catch (error) {
  console.error('\n❌ Erro durante a instalação:', error.message);
  console.error('\n🔧 Soluções possíveis:');
  console.error('   1. Execute como administrador');
  console.error('   2. Use: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser');
  console.error('   3. Instale manualmente: npm install express jsonwebtoken bcryptjs uuid cors helmet express-rate-limit swagger-jsdoc swagger-ui-express');
  console.error('   4. Use um terminal diferente (CMD, Git Bash)');
  process.exit(1);
}
