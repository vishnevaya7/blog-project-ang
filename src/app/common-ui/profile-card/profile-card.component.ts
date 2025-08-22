import { Component, Input } from '@angular/core';
import {Profile} from '../../data/interfaces/profile.inerfaces';
import {ImgUrlPipe} from '../../helpers/pipes/img-url.pipe';

@Component({
  selector: 'app-profile-card',

  standalone: true,
  templateUrl: './profile-card.component.html',
  imports: [
    ImgUrlPipe
  ],
  styleUrl: './profile-card.component.scss'
})
export class ProfileCardComponent {
  @Input() profile!: Profile;
}
