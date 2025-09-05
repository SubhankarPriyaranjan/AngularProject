import { Component, OnInit,} from '@angular/core';

@Component({
    moduleId: module.id,
    templateUrl: 'Blogs.component.html',
    styleUrls:['blogs.component.scss']
})

export class BlogsComponent implements OnInit {
    
    constructor(){}
    ngOnInit() {
        window.scrollTo(0, 0);
    }
}