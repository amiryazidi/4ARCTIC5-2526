import { Component } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {

  suggestions : Suggestion[] = [ ]

  // injecter le service dans le constructeur
  constructor(private  SuggService : SuggestionService) {}

  // récupérer les suggestions du service lors de l'initialisation du composant
  ngOnInit(){
   // this.suggestions =  this.SuggService.suggestions;

   this.SuggService.getAllSuggestions().subscribe({
    next : (data) => this.suggestions=data,
    error : (err) => console.log(err),
    complete : () => console.log('suggestions loaded')
   })
  }

  supp(id:number){
    this.SuggService.DeleteSuggestion(id).subscribe({
      next : () => this.ngOnInit(),
      error : (err) => console.log(err),
      complete : () => console.log('suggestion deleted')
    })
  }
}

