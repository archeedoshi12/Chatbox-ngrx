import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { io } from 'socket.io-client';
import { fromEvent } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

  constructor() { }

  private socket = io("http://localhost:4000");

  sendMessage(data: any) {
    this.socket.emit('message', data);
    return fromEvent(this.socket, 'messageReceived');
  }

  receivedReply(){
    const observable = new Observable<any>(observer => {
      this.socket.on('reply', (data) => {
        observer.next(data);
      })
      return () => {
        this.socket.disconnect();
      };
    });
    return observable;
  }
}
