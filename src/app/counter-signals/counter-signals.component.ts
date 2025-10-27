import { Component, computed, effect, EffectRef, signal } from '@angular/core';
import { CounterService } from './counter.service';

@Component({
  selector: 'counter-signals',
  imports: [],
  templateUrl: './counter-signals.component.html',
  styleUrl: './counter-signals.component.css',
  standalone: true
})
export class CounterSignalsComponent {
 
  curso =signal({
    id:1,
    name: "Angular Beginner"
  });

    cursos = signal([
      "Angular for Beginners",
      "Reactive Angular Course"
    ]);
    
  contador = signal(0);

  multiplier: number = 0;

  efectRef: EffectRef;

  


  constructor( public counterService: CounterService) {
    
    this.efectRef = effect((onCleanup)=>{

      onCleanup(() =>{

        console.log('cleanup occured!');
      });


      const counterValue = this.contador();

      const derivedCounterValue = this.derivedCounter();

      console.log( 'counter'+ {counterValue}+ 'derived Counter'+ derivedCounterValue);

    },
    {
      manualCleanup:true
    });
    
  }

 

  derivedCounter = computed(()=>
    {
       const counter = this.contador();

       const counterFromService = this.counterService.counter();

        if(this.multiplier >= 10)
          {  

             return counter * 10;
          }
          else
            {
              return 0;
            }


    });



  counter() {
 
    this.contador.update(value => value + 1);

    this.counterService.increment();

    this.curso.set({
      id:1,
      name: "holi bolu"
    });


    this.cursos.update(cursos => [...cursos, "Angular core deep dive"]);

}
  multiplieerFn() {

    this.multiplier++;

}

  onCleanup() {
  
    this.efectRef.destroy();
}

}
