import { Component } from '@angular/core';
import { Posts } from '../home/home';
import dataPosts from '../../assets/posts.json'
import { Card } from '../card/card';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-all',
  imports: [Card, RouterLink],
  templateUrl: './all.html',
  styleUrl: './all.css',
})
export class All {

 posts = dataPosts.posts;
filteredPosts: Posts[] = [];

constructor(private route: ActivatedRoute) {}

ngOnInit() {
  this.route.paramMap.subscribe(params => {
    let category = params.get('category');
    if(category=='bright') category='إضاءة'
    if(category=='portrate') category='بورتريه'
    if(category=='natural') category='مناظر طبيعية'
    if(category=='techniqes') category='تقنيات'
    if(category=='machines') category='معدات'
    this.route.queryParams.subscribe(query => {
      const search = (query['q'] || '').toLowerCase();

      this.filteredPosts = this.posts.filter(post => {
        const matchCategory =
          !category || post.category === category;
        
        const matchSearch =
          !search ||
          post.title.toLowerCase().includes(search) ||
          post.excerpt.toLowerCase().includes(search);

        return matchCategory && matchSearch;
      });
    });
    
  });
}


 
}
