import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';
import { MessageType } from '../../../enums/MessageType';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
})
export class MessageComponent {
  public readonly toast: ToastService = inject(ToastService);
  public readonly messageType = MessageType;
}
