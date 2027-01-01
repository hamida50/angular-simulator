import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast.service';
import { MessageType } from '../../../enums/MessageType';

@Component({
  selector: 'app-message',
  standalone: true,
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
   imports: [AsyncPipe],

})
export class MessageComponent {
  public readonly toast = inject(ToastService);
  public readonly messageType = MessageType;
}
