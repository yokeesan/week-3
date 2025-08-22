import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, ChildComponent],
  templateUrl: './parent.html',
  styleUrls: ['./parent.scss'],
})
export class ParentComponent {
  parentMessage = 'Hello Child! 👋 from Parent';
  messageFromChild = '';

  receiveMessage(eventValue: string) {
    this.messageFromChild = eventValue;
  }
}
