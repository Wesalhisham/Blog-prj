import { Component, OnInit } from '@angular/core';
import { Posts } from '../home/home';
import dataPosts from '../../assets/posts.json';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-detail',
  imports: [RouterLink],
  templateUrl: './blog-detail.html',
  styleUrl: './blog-detail.css',
})
export class BlogDetail implements OnInit {

  postId!: number;
  post!: Posts;
  posts: Posts[] = dataPosts.posts;
  postCat:string=''
  listCat!:Posts[]
  sections: { title: string; content: string }[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(p => {
      this.postId = Number(p.get('id'));
      this.post = this.posts.find(i => i.id === this.postId)!;

      this.parseContent(this.post.content);
        this.postCat=this.post.category
      this.listCat=this.posts.filter((i)=>i.category===this.postCat)
    });
  }
  

  parseContent(content: string) {
    const blocks = content.split('\n\n');

    let currentTitle = 'المقدمة';
    let currentContent: string[] = [];

    blocks.forEach(block => {
      if (block.startsWith('## ')) {

      
        if (currentContent.length) {
          this.sections.push({
            title: currentTitle,
            content: currentContent.join('\n\n')
          });
        }

        
        currentTitle = block.replace('## ', '').trim();
        currentContent = [];

      } else {
        currentContent.push(block);
      }
    });

 
    if (currentContent.length) {
      this.sections.push({
        title: currentTitle,
        content: currentContent.join('\n\n')
      });
    }

    console.log(this.sections)
  }
  
}





  
  
