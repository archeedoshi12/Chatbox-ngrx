import {
  Component,
  OnInit,
  ElementRef,
  ViewChild,
  ChangeDetectorRef,
} from '@angular/core';
import { Store } from '@ngrx/store';
import { ChatActions } from '../actions/chat.actions';
import { getMessageArray } from '../selectors/chat.selectors';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
})
export class ChatbotComponent implements OnInit {
  messageArray$: Observable<{ name: string; message: string }[]> = of([]);
  synth: any;
  voices: any;
  @ViewChild('messageContainer') messageContainer!: ElementRef;

  constructor(private store: Store, private cdr: ChangeDetectorRef) {}
  message: any = '';

  ngOnInit(): void {
    this.store.select(getMessageArray).subscribe((messageArray) => {
      this.messageArray$ = of(messageArray);
      this.cdr.detectChanges();
      this.scrollToBottom();
    });
  }

  sendMessage() {
    this.store.dispatch(
      ChatActions.sendMessage({ name: 'you', message: this.message })
    );
    this.message = '';
  }

  scrollToBottom(): void {
    try {
      this.messageContainer.nativeElement.scrollTop =
        this.messageContainer.nativeElement.scrollHeight;
    } catch (err) {
      console.error(err);
    }
  }
}
