import { Component } from '@angular/core';
import { Router, RouterOutlet, ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-blog',
  imports: [RouterOutlet,FormsModule,RouterLink,RouterLinkActive],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
constructor(private router: Router, private route: ActivatedRoute) {}

searchValue = '';

onSearch() {
  this.router.navigate([], {
    relativeTo: this.route,
    queryParams: { q: this.searchValue },
    queryParamsHandling: 'merge'
  });
}

}


