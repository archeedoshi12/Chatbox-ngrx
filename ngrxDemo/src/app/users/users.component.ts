import { Component, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { UsersActions } from '../actions/users.actions';
import * as UserSelectors from '../selectors/users.selectors';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit {
  componentName = 'User';
  title = 'ngrxDemo';
  users?: Observable<any>;
  p: any;
  // @Input() UserState?:

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.store.dispatch(UsersActions.loadUsersUserss());
    this.users = this.store.select(UserSelectors.getUsers);
  }
}
