import { Component, Input } from '@angular/core';
import { Posts } from '../home/home';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  // post:Posts={} as Posts -> custing
  @Input({required:true}) post!:Posts
}
