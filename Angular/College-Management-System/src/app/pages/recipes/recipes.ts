import { Component,OnInit,inject } from '@angular/core';
import { Recipes as RecipesService } from '../../services/recipes';
@Component({
  selector: 'app-recipes',
  imports: [],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes implements OnInit{
  private recipes = inject(RecipesService);

  ngOnInit(): void {
      this.recipes.getRecipes().subscribe({
        next: (res) => {
          console.log(res);
        },
        error: (err) => {
          console.log(err);
        }
      })
  }
  
}
