import { Component } from '@angular/core';
import { SuggestionService } from '../../../services/suggestion.service';
import { Suggestion } from '../../../models/suggestion';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail-suggestion',
  templateUrl: './detail-suggestion.component.html',
  styleUrl: './detail-suggestion.component.css'
})
export class DetailSuggestionComponent {
    suggestion !: Suggestion
    id!: number
  constructor(private SuggService : SuggestionService,
    // injecter le service pour récupérer les données de la suggestion à afficher
    private Act:ActivatedRoute) { }


  ngOnInit(){
    //1- recuperer l'id de la suggestion à afficher à partir de l'url
    this.id= this.Act.snapshot.params['id'];
    //2- utiliser le service pour récupérer la suggestion correspondante à l'id
    //this.suggestion = this.SuggService.suggestions.find(s => s.id == this.id)!;
  }
}
