import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightDirective } from './directives/highlight.directive';
import { ContainsPipe } from './pipes/contains.pipe'; // si créé en D

@NgModule({
  declarations: [
    HighlightDirective,
    ContainsPipe,
    // ContainsPipe  <-- ajoute-le ici après la création
  ],
  imports: [ CommonModule ],
  exports: [
    HighlightDirective,
    // ContainsPipe <-- exporte aussi la pipe
  ]
})
export class SharedModule { }
