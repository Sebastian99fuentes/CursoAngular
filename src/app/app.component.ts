import {AfterContentChecked, AfterViewChecked, AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Host, Inject, InjectionToken, Injector, OnInit, Optional, QueryList, signal, ViewChild, ViewChildren} from '@angular/core';
import {COURSES} from '../db-data';
import {Course} from './model/course';
import {CoursesService} from './courses/services/courses.service';
import { createCustomElement } from '@angular/elements';
import { APP_CONFIG, CONFIG_TOKEN } from './config';
import { AppConfig } from './config';
import { FilterByCategoryPipe } from './courses/filter-by-category.pipe';
import { CourseTitleComponent } from './course-title/course-title.component';
import { CourseCardComponent } from './courses/course-card/course-card.component';
import { CourseImageComponent } from './courses/course-image/course-image.component';

import { CounterSignalsComponent } from "./counter-signals/counter-signals.component";
import { CounterService } from './counter-signals/counter.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: true,
        imports: [
    CourseCardComponent,
    CourseImageComponent,
    CounterSignalsComponent
]

})
export class AppComponent implements OnInit, AfterContentChecked, AfterViewChecked {

   prefetch: boolean = false;
    display : boolean = false;

    counter = signal(0);

      course = signal({
        id: 1,
        title: " Angular for Beginners"
      });

    cursos = signal([
      "Angular for Beginners",
      "Reactive Angular Course"
    ]);



  increment() {

    this.counter.set(this.counter() + 1);

    this.counter.update(val => val + 1);


}

onPrefetch() {

 this.prefetch = true;
}
onDisplay()
{
  this.display = true;
}

  courses :Course[] = COURSES;

  courseTotal = this.courses.length;  
  
  constructor( 
    private counterService:  CounterService,
    private CoursesService: CoursesService,
      @Inject(CONFIG_TOKEN) private config: AppConfig,
      private injector: Injector  
     ) 
     {
  }


  ngOnInit() {

    const htmlElement = createCustomElement( CourseTitleComponent,{ injector: this.injector});

    customElements.define('course-title', htmlElement);
    

  }

  ngAfterViewChecked(): void {
    
    console.log("ngAfterViewChecked AppComponent");
  }

  save(course: Course) 
  {
    this.CoursesService.saveCourse(course)
      .subscribe(
      () => console.log("Course saved!")
      );
      
  }

  onEditCourses()
  {
    console.log("Editing Courses...");

  }

  ngAfterContentChecked(): void {
    console.log("ngAfterContentChecked AppComponent");
  }

}
