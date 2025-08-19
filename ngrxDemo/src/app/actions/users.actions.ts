import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const UsersActions = createActionGroup({
  source: 'Users',
  events: {
    'LoadUsers Userss': emptyProps(),
    'LoadUsers Userss Success': props<{ data: any }>(),
    'LoadUsers Userss Failure': props<{ error: any }>(),
  },
});
