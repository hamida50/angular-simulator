import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { MessageType } from '../../enums/MessageType';
import { Message } from '../../interfaces/message';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly messagesSubject = new BehaviorSubject<Message[]>([]);
  public readonly messages$: Observable<Message[]> = this.messagesSubject.asObservable();
  private nextId: number = 1;

  public showSuccess(text: string): void { this.addMessage(text, MessageType.Success); }
  public showInfo(text: string): void { this.addMessage(text, MessageType.Info); }
  public showWarn(text: string): void { this.addMessage(text, MessageType.Warning); }
  public showError(text: string): void { this.addMessage(text, MessageType.Error); }

  public closeMessage(id: number): void {
    this.messagesSubject.next(this.messagesSubject.value.filter((m) => m.id !== id));
  }

  private addMessage(text: string, type: MessageType): void {
    const id: number = this.nextId++;
    this.messagesSubject.next([{ id, text, type }, ...this.messagesSubject.value]);
    setTimeout(() => this.closeMessage(id), 5000);
  }
}
