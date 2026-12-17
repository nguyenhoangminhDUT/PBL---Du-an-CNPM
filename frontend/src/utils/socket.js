import { io } from 'socket.io-client';

let socketInstance = null;
let lastTokenSnapshot = null;

export const getSocket = () => {
  const currentToken = typeof window !== 'undefined' ? (localStorage.getItem('wg_token') || '') : '';

  if (socketInstance && lastTokenSnapshot !== currentToken) {
    socketInstance.auth = { token: currentToken };
    if (socketInstance.connected) {
      socketInstance.disconnect().connect();
    }
    lastTokenSnapshot = currentToken;
  }

  if (!socketInstance) {
    const rawApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
    const socketUrl = rawApiUrl.startsWith('http')
      ? rawApiUrl.replace(/\/api\/?$/, '')
      : window.location.origin;

    lastTokenSnapshot = currentToken;
    socketInstance = io(socketUrl, {
      withCredentials: true,
      auth: (cb) => {
        const latestToken = typeof window !== 'undefined' ? (localStorage.getItem('wg_token') || '') : '';
        cb({ token: latestToken });
      },
      transports: ['websocket', 'polling'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000
    });
  }

  return socketInstance;
};

export default getSocket;
