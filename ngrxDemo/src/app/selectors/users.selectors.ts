import { createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromUserReducer from '../reducers/users.reducer';

export const getUsersState =
  createFeatureSelector<fromUserReducer.State>('users');

export const loading = createSelector(
  getUsersState,
  (state: fromUserReducer.State) => {
    console.log("loading",state.loading); 
    return state.loading;
  }
);

export const getUsers = createSelector(
  getUsersState,
  (state: fromUserReducer.State) => {
    console.log('selectors', state.users);
    return state.users;
  }
);
