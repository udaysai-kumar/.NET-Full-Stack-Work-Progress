import { Component } from '@angular/core';

@Component({
  selector: 'app-send-email',
  imports: [],
  templateUrl: './send-email.html',
  styleUrl: './send-email.css',
})
export class SendEmail {
  message=`hey hi Dear
          TCS HR this is uday ..congratulations  your shortlested reound 
          please follow the next steps
          regard
          -------
          hr
          hr@tcs.com`

     sendMessage(){
      return this.message;
     }     
}
