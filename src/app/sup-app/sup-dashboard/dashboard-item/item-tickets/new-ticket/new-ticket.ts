import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedButtonComponent } from '../../../../shared/button/button';
import { ControlComponent } from '../../../../shared/control/control';

@Component({
  selector: 'new-ticket',
  imports: [SharedButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.html',
  styleUrls: ['./new-ticket.css'],
})
export class NewTicketComponent {
  onSubmit(title: string, ticketText: string): void {
    console.log('title: ', title, '\nticketText: ', ticketText);
  }
}
