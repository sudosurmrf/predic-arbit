import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect(url = 'http://localhost:5000') {
    if (this.socket) {
      return this.socket;
    }

    this.socket = io(url, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      console.log('Connected to server');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  subscribe(channel) {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    this.socket.emit('subscribe', { channel });
  }

  unsubscribe(channel) {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    this.socket.emit('unsubscribe', { channel });
  }

  onConnect(callback) {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    this.socket.on('connect', callback);
  }

  onDisconnect(callback) {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    this.socket.on('disconnect', callback);
  }

  onArbitrageUpdate(callback) {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    this.socket.on('arbitrage-opportunity', callback);
  }

  emit(event, data) {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    this.socket.emit(event, data);
  }

  on(event, callback) {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    this.socket.on(event, callback);
  }

  off(event, callback) {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    this.socket.off(event, callback);
  }
}

export const socketService = new SocketService();