import { Injectable, signal } from '@angular/core';
import { MessageType } from '../../enums/MessageType';
import { Message } from '../../interfaces/message';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly list = signal<Message[]>([]);
  public readonly messages = this.list.asReadonly();
  private nextId: number = 1;

  public showSuccess(text: string): void { this.addMessage(text, MessageType.Success); }
  public showInfo(text: string): void { this.addMessage(text, MessageType.Info); }
  public showWarn(text: string): void { this.addMessage(text, MessageType.Warning); }
  public showError(text: string): void { this.addMessage(text, MessageType.Error); }

  public closeMessage(id: number): void {
    this.list.update((items) => items.filter((item) => item.id !== id));
  }

  private addMessage(text: string, type: MessageType): void {
    const id: number = this.nextId++;
    this.list.update((items) => [{ id, text, type }, ...items]);
    setTimeout(() => this.closeMessage(id), 5000);
  }
}
