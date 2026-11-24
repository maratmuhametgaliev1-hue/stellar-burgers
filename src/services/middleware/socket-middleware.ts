import type { AppDispatch, RootState } from '../store';
import type { Middleware, MiddlewareAPI } from '@reduxjs/toolkit';

export type TWsActions = {
  wsInit: string;
  wsDisconnect: string;
  onOpen: string;
  onClose: string;
  onError: string;
  onMessage: string;
};

export const socketMiddleware = (wsActions: TWsActions): Middleware => {
  return ((store: MiddlewareAPI<AppDispatch, RootState>) => {
    let socket: WebSocket | null = null;

    return (next) => (action: { type: string; payload?: unknown }) => {
      const { dispatch } = store;
      const { type, payload } = action;
      const { wsInit, wsDisconnect, onOpen, onClose, onError, onMessage } = wsActions;

      if (type === wsInit && typeof payload === 'string') {
        socket = new WebSocket(payload);
      }

      if (socket) {
        socket.onopen = (event: Event): void => {
          dispatch({ type: onOpen, payload: event });
        };
        socket.onerror = (event: Event): void => {
          dispatch({ type: onError, payload: event });
        };
        socket.onmessage = (event: MessageEvent): void => {
          const data = event.data as string;
          dispatch({
            type: onMessage,
            payload: JSON.parse(data) as Record<string, unknown>,
          });
        };
        socket.onclose = (event: CloseEvent): void => {
          dispatch({ type: onClose, payload: event });
        };

        if (type === wsDisconnect) {
          socket.close();
          socket = null;
        }
      }
      next(action);
    };
  }) as Middleware;
};
