import React, { useState } from 'react';


//potion brewing component - lets u make potions n stuff




interface PotionBrewingProps {
    potion_count: number;
    ingredient_inventory: {[key: string]: number};
    onBrew: (recipe: {[key: string]: number}) => boolean;
    unlocked_features: Set<string>;
    magic_power: number;
}

// brew recipes - prob should add more later lol
const BREW_RECIPES = [
    {
        id: 1,
        name: 'Healing Potion',
        emoji: '🧪',
        ingredients: { '🍄': 2, '🌿': 1 } as {[key: string]: number},
        description: 'Restore vitality'
    },
    {
        id: 2,
        name: 'Mana Elixir',
        emoji: '✨',
        ingredients: { '⭐': 2, '💧': 1 } as {[key: string]: number},
        description: 'Mystical energy'
    },
    {
        id: 3,
        name: 'Nature Brew',
        emoji: '🌿',
        ingredients: { '🌿': 3, '💧': 2 } as {[key: string]: number},
        description: 'Natural essence'
    },
    {
        id: 4,
        name: 'Star Potion',
        emoji: '⭐',
        ingredients: { '⭐': 2, '🍄': 2, '💧': 1 } as {[key: string]: number},
        description: 'Celestial power'
    }
];




const PotionBrewing: React.FC<PotionBrewingProps> = ({ 
    potion_count, 
    ingredient_inventory,
    onBrew,
    unlocked_features,
    // magic_power - could be used for visual effects mayb
}) => {
    console.log("PotionBrewing loaded, potion count:", potion_count)
    
    
    
    const [selected_recipe, setSelectedRecipe] = useState(BREW_RECIPES[0]);




    //handle brew button click
    const handleBrewClickAndUpdateInventory = () => {
        console.log("brew button clicked, recipe:", selected_recipe.name)
        console.log("ingredients needed:", selected_recipe.ingredients)
        
        
        const success = onBrew(selected_recipe.ingredients);
        if (success) {
            console.log("brew successful!")
        } else {
            console.log("brew failed - not enough ingredients")
        }




    };

    //check if we can brew this recipe
    const canBrewThisRecipeWithCurrentInventory = (recipe: typeof BREW_RECIPES[0]): boolean => {
        const cost_multiplier = unlocked_features.has('magic_aura') ? 0.75 : 1;
        console.log("checking if can brew:", recipe.name, "cost multiplier:", cost_multiplier)
        
        
        
        for (const [emoji, required] of Object.entries(recipe.ingredients)) {
            const adjusted_cost = Math.ceil(required * cost_multiplier);
            const have = ingredient_inventory[emoji] || 0;
            console.log("ingredient:", emoji, "need:", adjusted_cost, "have:", have)
            if (have < adjusted_cost) {
                return false;
            }
        }
        return true;
    };




    //get adjusted cost with discount
    const getAdjustedCostWithDiscount = (required: number): number => {
        const cost_multiplier = unlocked_features.has('magic_aura') ? 0.75 : 1;
        return Math.ceil(required * cost_multiplier);
    };




    return (
        <div className="brewing-section">
            <div className="section-header">
                <div className="potion-counter-large">
                    <span className="counter-emoji">🧪</span>
                    <div className="counter-info">
                        <div className="counter-number">{potion_count}</div>
                        <div className="counter-label">Potions Brewed</div>
                    </div>
                </div>
            </div>




            <div className="inventory-display">
                <h3>Your Ingredients</h3>
                <div className="ingredient-grid">
                    {Object.entries(ingredient_inventory).map(([emoji, count]) => (
                        <div key={emoji} className="ingredient-item">
                            <div className="ingredient-emoji">{emoji}</div>
                            <div className="ingredient-count">{count}</div>
                        </div>
                    ))}
                </div>
            </div>




            <div className="recipes-section">
                <h3>Brewing Recipes</h3>
                <div className="recipe-grid">
                    {BREW_RECIPES.map(recipe => {
                        const can_make = canBrewThisRecipeWithCurrentInventory(recipe);
                        const is_selected = selected_recipe.id === recipe.id;

                        return (
                            <div
                                key={recipe.id}
                                onClick={() => {
                                    console.log("recipe selected:", recipe.name)
                                    setSelectedRecipe(recipe)
                                }}
                                className={`recipe-card ${is_selected ? 'selected' : ''} ${!can_make ? 'disabled' : ''}`}
                            >
                                <div className="recipe-emoji">{recipe.emoji}</div>
                                <div className="recipe-name">{recipe.name}</div>
                                <div className="recipe-description">{recipe.description}</div>
                                <div className="recipe-ingredients">
                                    {Object.entries(recipe.ingredients).map(([emoji, count]) => {
                                        const adjusted = getAdjustedCostWithDiscount(count);
                                        const is_discounted = adjusted < count;
                                        return (
                                            <span key={emoji} className="recipe-ingredient">
                                                {emoji} ×{adjusted}
                                                {is_discounted && <span className="discount-badge">-25%</span>}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>




                <button
                    onClick={handleBrewClickAndUpdateInventory}
                    disabled={!canBrewThisRecipeWithCurrentInventory(selected_recipe)}
                    className='brew-button'
                >
                    ✨ Brew {selected_recipe.name}
                </button>
            </div>
        </div>
    );
};




export default PotionBrewing;
