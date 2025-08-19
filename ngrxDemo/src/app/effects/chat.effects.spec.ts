import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { ChatEffects } from './chat.effects';

describe('ChatEffects', () => {
  let actions$: Observable<any>;
  let effects: ChatEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ChatEffects,
        provideMockStore(),
        provideMockActions(() => actions$)
      ]
    });

    effects = TestBed.inject(ChatEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
