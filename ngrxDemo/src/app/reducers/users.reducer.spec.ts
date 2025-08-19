import { reducer, initialState } from './users.reducer';
import { UsersActions } from '../actions/users.actions';

describe('Users Reducer', () => {
  it('should set loading to true and clear error on loadUsersUserss action', () => {
    const action = UsersActions.loadUsersUserss();

    const result = reducer(initialState, action);

    expect(result).toEqual({
      ...initialState,
      loading: true,
      error: null,
    });
  });

  it('should update users, set loading to false, and clear error on loadUsersUserssSuccess action', () => {
    const mockUsers = [
      { id: 1, name: 'User 1' },
      { id: 2, name: 'User 2' },
    ];
    const action = UsersActions.loadUsersUserssSuccess({ data: mockUsers });

    const result = reducer(initialState, action);

    expect(result).toEqual({
      ...initialState,
      users: mockUsers,
      loading: false,
      error: null,
    });
  });

  it('should set loading to false and update error on loadUsersUserssFailure action', () => {
    const mockError = new Error('Failed to load users');
    const action = UsersActions.loadUsersUserssFailure({ error: mockError });

    const result = reducer(initialState, action);

    expect(result).toEqual({
      ...initialState,
      loading: false,
      error: mockError,
    });
  });

  it('should return the previous state', () => {
    const action = {} as any;

    const result = reducer(initialState, action);

    expect(result).toBe(initialState);
  });
});
