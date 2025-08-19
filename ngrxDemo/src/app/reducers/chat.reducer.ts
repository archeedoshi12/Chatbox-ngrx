import { createReducer, on } from '@ngrx/store';
import { ChatActions } from '../actions/chat.actions';

export interface ChatbotState {
  messageArray: { name: string; message: string }[];
  error: any;
}

export const initialState: ChatbotState = {
  messageArray: [],
  error: null
};

export const reducer = createReducer(
  initialState,
  on(ChatActions.sendMessage, (state, { name, message }) => {
    const newMessage = { name, message };
    return {
      ...state,
      messageArray: [...state.messageArray, newMessage]
    };
  }),
  on(ChatActions.receivedReply, (state, { name, outputMessage }) => {
    return {
      ...state,
      messageArray: [...state.messageArray, { name: name, message: outputMessage }],
    };
  }),
  on(ChatActions.error, (state, { error }) => ({
    ...state,
    error,
  }))
);

