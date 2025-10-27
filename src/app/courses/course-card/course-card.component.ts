import {

    Attribute,

    Component,

    EventEmitter,
    Input,
    OnInit,
    input,
    Output,
    OnChanges,
    SimpleChanges,
    SimpleChange,
    effect,

} from '@angular/core';
import {Course} from '../../model/course';
import {CoursesService} from '../services/courses.service';
import { CourseTitleComponent } from 'src/app/course-title/course-title.component';

@Component({
    selector: 'course-card',
    templateUrl: './course-card.component.html',
    styleUrls: ['./course-card.component.css'],
    standalone: true,
    imports: [
        CourseTitleComponent
    ],
    
   
})
export class CourseCardComponent implements OnInit, OnChanges    {

    // @Input()
    // course: Course;
    
      course = input<Course>();

    //  course = input.required<Course>();

    // course = input<Course>(null, {
    //     alias:"tutorial",
    //     transform: (val) =>{}
    // })

    @Input()
    cardIndex: number;



    @Output('courseChanged')
    courseEmitter = new EventEmitter<Course>();


    constructor( private coursesService: CoursesService,
        @Attribute('type') private type: string
    ) {
        console.log("courrsese"+ coursesService.id);

        effect(() =>
            {
            
                console.log('new course value:', this.course())
            });
    }
    ngOnChanges(changes: SimpleChanges) {
       
        if(changes['course']){

        }
    }

    ngOnInit() {
           
            console.log("ngOnInit ");
    }


    onSaveClicked(description:string) {

        this.courseEmitter.emit({...this.course(), description});

    }


    onTitleChanged(newTitle: string) 
    {
        this.course().description = newTitle;

    }

}
