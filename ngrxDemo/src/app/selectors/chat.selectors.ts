import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ChatbotState } from '../reducers/chat.reducer';

const getChatbotFeatureState = createFeatureSelector<ChatbotState>('chat');

export const getMessageArray = createSelector(
  getChatbotFeatureState,
  (state) => {
    return state.messageArray}
);