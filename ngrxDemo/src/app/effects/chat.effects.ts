import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { SocketService } from '../apis/socket.service';
import { map, catchError, of, mergeMap } from 'rxjs';
import { Store } from '@ngrx/store';
import { ChatActions } from '../actions/chat.actions';
import { concatMap } from 'rxjs/operators';
@Injectable()
export class ChatEffects {
  constructor(
    private actions$: Actions,
    private chatService: SocketService,
  ) {}

  sendMessage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ChatActions.sendMessage),
      mergeMap((action) =>
        this.chatService.sendMessage(action.message).pipe(
          catchError((error) => of(ChatActions.error({ error })))
        )
      )
    )
  );

  receivedMessage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ChatActions.sendMessage),
      concatMap((action) => {
        return this.chatService.receivedReply().pipe(
          map((messages) => {
            return ChatActions.receivedReply({
              name: 'bot',
              outputMessage: messages.outputMessage,
            });
          }),
          catchError((error) => of(ChatActions.error({ error })))
        );
      })
    )
  );
}
