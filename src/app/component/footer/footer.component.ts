import { Component, Inject } from '@angular/core';
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  constructor(@Inject('AGILENT_TRUSTED_ANSWER_LOGO') public agilent_trusted_answer_logo:string) {}
}