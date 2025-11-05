import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function futurDateValidator(days: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    // Si le champ est vide, ne pas valider (le validateur required s'en chargera)
    if (!control.value) {
      return null;
    }

    const selectedDate = new Date(control.value);
    const today = new Date();
    
    // Réinitialiser l'heure pour comparer seulement les dates
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);
    
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + days);

    if (isNaN(selectedDate.getTime()) || selectedDate < minDate) {
      return { 
        futureDateInvalid: `La date doit être dans le futur, minimum ${days} jours à partir d'aujourd'hui.` 
      };
    }

    return null;
  };
}