import { io } from 'socket.io-client';

let socketInstance = null;

export const getSocket = () => {
  if (!socketInstance) {
    const rawApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
    const socketUrl = rawApiUrl.replace(/\/api\/?$/, '');

    socketInstance = io(socketUrl, {
      withCredentials: true,
      transports: ['websocket', 'polling'],
      autoConnect: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000
    });
  }

  return socketInstance;
};

export default getSocket;
