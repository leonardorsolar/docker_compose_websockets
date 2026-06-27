// server.js
const express = require('express');
const http = require('http');
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app); // Cria um servidor HTTP usando o Express

// Configura o Socket.IO para usar o servidor HTTP
const io = new Server(server, {
  cors: { // ESSENCIAL: Configuração de CORS para permitir conexões do seu frontend
    origin: process.env.CORS_ORIGIN || "http://localhost:5173", // Endereço onde seu app React estará rodando
    methods: ["GET", "POST"]
  }
});

const PORTA = process.env.PORT || 3001; // É bom usar uma porta diferente da aplicação React

console.log('🚀 Servidor Socket.IO da Rocketseat preparando para decolar...');

// Evento principal: acontece toda vez que um novo cliente se conecta
io.on('connection', (socket) => { // 'socket' representa a conexão individual com aquele cliente
  console.log(`✨ Novo foguete conectado: ${socket.id}. Olá, Diego! Bem-vindo(a)!`);

  // Ouvindo um evento customizado enviado pelo cliente (ex: 'novaMensagemDoChat')
  socket.on('novaMensagemDoChat', (dados) => {
    // 'dados' é o objeto que o cliente enviou (ex: { autor: 'Laís', texto: 'bora codar!' })
    console.log(`💬 Mensagem de ${dados.autor || 'um Dev anônimo'}: ${dados.texto}`);

    // Agora, vamos retransmitir essa mensagem para TODOS os clientes conectados
    // Usamos io.emit para enviar para todos, inclusive quem mandou a mensagem original
    io.emit('mensagemRecebidaNoChat', {
      autor: dados.autor,
      texto: dados.texto,
      timestamp: new Date() // Adiciona um timestamp no servidor
    });

    // Se quiséssemos enviar para todos, EXCETO o remetente (útil para notificar "Fulano fez X"):
    // socket.broadcast.emit('mensagemRecebidaNoChat', { autor: dados.autor, texto: dados.texto, timestamp: new Date() });
  });

  // Evento que acontece quando o cliente se desconecta
  socket.on('disconnect', () => {
    console.log(`👋 Foguete ${socket.id} voltou para a base. Até logo!`);
  });

  // Podemos também enviar uma mensagem só para o cliente que acabou de conectar
  socket.emit('boasVindas', 'Bem-vindo(a) à plataforma interativa da Rocketseat! Conectado com sucesso.');
});

// Inicia o servidor HTTP (que por sua vez inicia o Socket.IO)
server.listen(PORTA, () => {
  console.log(`🛰️ Servidor Socket.IO no ar na porta ${PORTA}! Pronto para interações em tempo real!`);
});