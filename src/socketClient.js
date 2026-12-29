import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.PROD
    ? 'https://trello-api.duckdns.org'
    : 'http://localhost:8017'

export const socketIoInstance = io(SOCKET_URL)