import { NgxUnlessDirective } from './ngx-unless.directive';

describe('NgxUnlessDirective', () => {
  it('should create an instance', () => {
    const templateRef = {} as any;
    const viewContainerRef = {} as any;
    const directive = new NgxUnlessDirective(templateRef, viewContainerRef);
    expect(directive).toBeTruthy();
  });
});
