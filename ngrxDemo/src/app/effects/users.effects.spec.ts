import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { UsersEffects } from './users.effects';
import { provideMockStore } from '@ngrx/store/testing';
import { cold, hot } from 'jasmine-marbles';
import { UsersActions } from '../actions/users.actions';
import { UsersService } from '../apis/users.service';

describe('UsersEffects', () => {
  let actions$: Observable<any>;
  let effects: UsersEffects;
  let userService: jasmine.SpyObj<UsersService>;

  beforeEach(() => {
    const userServiceSpy = jasmine.createSpyObj('UsersService', ['loadUser']);
    TestBed.configureTestingModule({
      providers: [
        UsersEffects,
        provideMockStore(),
        provideMockActions(() => actions$),
        {
          provide: UsersService,
          useValue: userServiceSpy,
        },
      ],
      imports: [HttpClientTestingModule]
    });

    effects = TestBed.inject(UsersEffects);
    userService = TestBed.inject(UsersService) as jasmine.SpyObj<UsersService>;
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  it('should dispatch loadUsersUserssSuccess action on successful user load', () => {
    const mockUsers = [{ id: 1, name: 'User 1' }, { id: 2, name: 'User 2' }];
    const action = UsersActions.loadUsersUserss();

    actions$ = hot('-a', { a: action });
    const response = cold('-b', { b: mockUsers });
    userService.loadUser.and.returnValue(response);

    const expectedAction = UsersActions.loadUsersUserssSuccess({ data: mockUsers });

    expect(effects.loadUsers$).toBeObservable(hot('--c', { c: expectedAction }));
  });

  it('should dispatch loadUsersUserssFailure action on user load error', () => {
    const action = UsersActions.loadUsersUserss();
    const error = new Error('Failed to load users');

    actions$ = hot('-a', { a: action });
    const response = cold('-#', {}, error);
    userService.loadUser.and.returnValue(response);

    const expectedAction = UsersActions.loadUsersUserssFailure({ error });

    expect(effects.loadUsers$).toBeObservable(hot('--b', { b: expectedAction }));
  });
});
