import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-list-categories',
  templateUrl: './list-categories.component.html',
  styleUrls: ['./list-categories.component.css']
})
export class ListCategoriesComponent implements OnInit {
  categories = [
    { nom: 'Grand électroménager', image: 'assets/images/categorie_electromenager.jpg' },
    { nom: 'Petit électroménager', image: 'assets/images/categorie_petit_electromenager.jpg' },
    { nom: 'Produits informatiques', image: 'assets/images/categorie_produits_informatiques.jpg' },
    { nom: 'Smart Phones', image: 'assets/images/categorie_smartPhone.jpg' },
    { nom: 'TV, images et son', image: 'assets/images/categorie_tv_image_son.jpg' },
    { nom: 'Produits voiture', image: 'assets/images/produits_nettoyages.jpg' }
  ];

  constructor() { }

  ngOnInit(): void { }
}
