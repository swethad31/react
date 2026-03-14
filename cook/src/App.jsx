import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [recipe, setRecipe] = useState("Spicy Arrabiata Penne");
  const [meals,setIngredients] = useState(null);

  const getRecipe = async()=>{
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${recipe}`);
    let result = await response.json();
    console.log(result);
    setIngredients(result.meals);
  };

useEffect(()=>{
  getRecipe();
},[recipe])


  return (
    <div className='App'>
      <div className='recipe-card'>
  
        <div className='search'>
        <img className='recipe-icon' src='https://img.icons8.com/?size=100&id=6UAzt0EzJA3d&format=png&color=000000' alt="ricon"></img>
          <input type="search" placeholder="Search for a recipe" spellCheck="false" onChange={(e)=>setRecipe(e.target.value)} />
        </div>
        
        <div className='details'>
         {meals?meals.map((meal, index) => (
          <div key={index} className='meal-info'>
            <h2>{meal.strMeal}</h2>
            <img src={meal.strMealThumb} alt={meal.strMeal} className='meal-img'/>
            <h3>Instructions</h3>
            <p>{meal.strInstructions}</p>

            <h3>Ingredients</h3>
            <ul>
              {Array.from({length:20},(_,i)=>{
                const ingredient = meal[`strIngredient${i+1}`];
                const measure= meal[`strMeasure${i+1}`];
                return ingredient && ingredient.trim() !== '' ? (
                  <li key={i}>{`${ingredient} - ${measure}`}</li>
                ):null;
              })}
              </ul>
          </div>
         )):<p>No recipe found</p>}
        </div>   
      </div>
    </div>
  );
}

export default App;
