import { createActionGroup, props } from '@ngrx/store';

export const ChatActions = createActionGroup({
  source: 'Chat',
  events: {
    'Send Message': props<{ name: string, message: string }>(),
    'Received Reply': props<{ name: string, outputMessage: string }>(),
    'Error': props<{ error: any }>(),
  }
});
