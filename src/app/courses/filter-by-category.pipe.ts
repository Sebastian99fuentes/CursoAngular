import { Pipe, PipeTransform } from "@angular/core";

@Pipe(
    {
        name: 'FilterByCategory',
         standalone: false,
         pure: false
    }
)

export  class FilterByCategoryPipe implements PipeTransform{

    transform (courses: any[], category: string)  {
    
        return courses.filter( course => course.category === category);
    }
}