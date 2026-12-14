import { useEffect, useState } from 'react';
import { useWebSocketStore } from '../store/useWebSocketStore';

const INITIAL_RETRY_MS = 1000;
const MAX_RETRY_MS = 10_000;

export const useWebSocket = (url: string) => {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let active = true;
    let socket: WebSocket | undefined;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let delay = INITIAL_RETRY_MS;
    setIsConnected(false);

    function retry() {
      if (!active || retryTimer !== undefined) return;
      retryTimer = setTimeout(() => {
        retryTimer = undefined;
        connect();
      }, delay);
      delay = Math.min(delay * 2, MAX_RETRY_MS);
    }

    function connect() {
      if (!active) return;

      let ws: WebSocket;
      try {
        ws = new WebSocket(url);
      } catch {
        retry();
        return;
      }
      socket = ws;
      const isCurrent = () => active && socket === ws;

      ws.onopen = () => {
        if (!isCurrent()) return;
        delay = INITIAL_RETRY_MS;
        setIsConnected(true);
      };
      ws.onclose = () => {
        if (!isCurrent()) return;
        socket = undefined;
        setIsConnected(false);
        retry();
      };
      ws.onerror = () => {
        if (!isCurrent()) return;
        setIsConnected(false);
        // Schedule the next attempt from close, so error + close cannot start two retries.
        if (ws.readyState === WebSocket.CONNECTING || ws.readyState === WebSocket.OPEN) {
          ws.close();
        }
      };
      ws.onmessage = (event) => {
        if (!isCurrent()) return;
        let parsed: unknown;
        try {
          parsed = JSON.parse(event.data);
        } catch {
          return;
        }
        if (
          typeof parsed === 'object' && parsed !== null &&
          'timestamp' in parsed && 'value' in parsed &&
          typeof parsed.timestamp === 'number' && Number.isFinite(parsed.timestamp) &&
          typeof parsed.value === 'number' && Number.isFinite(parsed.value)
        ) {
          useWebSocketStore.getState().addData({
            timestamp: parsed.timestamp,
            value: parsed.value,
          });
        }
      };
    }

    connect();

    return () => {
      active = false;
      clearTimeout(retryTimer);
      if (socket) {
        socket.onopen = socket.onclose = socket.onerror = socket.onmessage = null;
        if (socket.readyState === WebSocket.CONNECTING || socket.readyState === WebSocket.OPEN) {
          socket.close();
        }
      }
    };
  }, [url]);

  return { isConnected };
};
