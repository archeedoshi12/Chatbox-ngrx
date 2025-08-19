import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UsersService } from '../apis/users.service';
import { UsersActions } from '../actions/users.actions';
import {
  map,
  catchError,
  mergeMap,
  switchMap,
  withLatestFrom,
  tap,
} from 'rxjs/operators';
import { of } from 'rxjs';
import { Store } from '@ngrx/store';

@Injectable()
export class UsersEffects {
  constructor(
    private actions$: Actions,
    private userService: UsersService,
    private store: Store<any>
  ) {}

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUsersUserss),
      tap(() => {
        console.log('new getMockDataEffect occurred in queue');
      }),
      switchMap((action) => {
        console.log('new getMockDataEffect running');
        return this.userService.loadUser().pipe(
          map((res) => {
            console.log(res);            
            return UsersActions.loadUsersUserssSuccess({ data: res });
          }),
          catchError((error) =>
            of(UsersActions.loadUsersUserssFailure({ error }))
          ),
          tap(() => {
            console.log('getMockDataEffect Finished');
          })
        );
      })
    )
  );
}
