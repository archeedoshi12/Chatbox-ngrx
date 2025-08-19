import { isDevMode } from '@angular/core';
import {
  ActionReducer,
  ActionReducerMap,
  createFeatureSelector,
  createSelector,
  MetaReducer
} from '@ngrx/store';
import * as fromUserReducer from './users.reducer';
import * as fromChatReducer from './chat.reducer';
import { ChatState } from '../models/chat.model';


export interface State {
  users: fromUserReducer.State,
  chat: fromChatReducer.ChatbotState
}

export const reducers: ActionReducerMap<State> = {
  users: fromUserReducer.reducer,
  chat: fromChatReducer.reducer
};


export const metaReducers: MetaReducer<State>[] = isDevMode() ? [] : [];
