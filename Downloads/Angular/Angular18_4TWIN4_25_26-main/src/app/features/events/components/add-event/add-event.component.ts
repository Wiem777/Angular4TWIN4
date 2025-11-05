import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { futurDateValidator } from '../../../../shared/validators/futur-date.validator';
@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.css']
})
export class AddEventComponent implements OnInit {
  eventForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.eventForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('[a-zA-Z ]*')
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      date: ['', [
        Validators.required,
        futurDateValidator(7)
      ]],
      price: ['', [
        Validators.required,
        Validators.pattern('^\\d+(\\.\\d+)?$')
      ]],
      nbPlaces: ['', [
        Validators.required,
        Validators.pattern('^[1-9][0-9]?$|^100$')
      ]],
      image: ['']
    });
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      const newEvent = {
        id: 0, // Auto-incrémenté
        ...this.eventForm.value,
        nbLikes: 0,
        organizerId: 1
      };
      
      console.log('Événement créé:', newEvent);
      alert('Événement ajouté avec succès!');
      
      // Réinitialiser le formulaire
      this.eventForm.reset();
    } else {
      // Marquer tous les champs comme touched pour afficher les erreurs
      this.markFormGroupTouched();
    }
  }

  // Méthode utilitaire pour marquer tous les champs comme touched
  private markFormGroupTouched(): void {
    Object.keys(this.eventForm.controls).forEach(key => {
      const control = this.eventForm.get(key);
      control?.markAsTouched();
    });
  }

  // Getters pour faciliter l'accès aux contrôles dans le template
  get title() { return this.eventForm.get('title'); }
  get description() { return this.eventForm.get('description'); }
  get date() { return this.eventForm.get('date'); }
  get price() { return this.eventForm.get('price'); }
  get nbPlaces() { return this.eventForm.get('nbPlaces'); }
  get image() { return this.eventForm.get('image'); }
}