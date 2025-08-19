import { createReducer, on } from '@ngrx/store';
import { UsersActions } from '../actions/users.actions';

export const usersFeatureKey = 'users';

export interface State {
  users: any;
  loading: boolean;
  error: any;
}

export const initialState: State = {
  users: [],
  loading: false,
  error: null,
};

export const reducer = createReducer(
  initialState,
  on(UsersActions.loadUsersUserss, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(UsersActions.loadUsersUserssSuccess, (state, { data }) => (
    {
    ...state,
    users: data,
    loading: false,
    error: null,
  })),
  on(UsersActions.loadUsersUserssFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
