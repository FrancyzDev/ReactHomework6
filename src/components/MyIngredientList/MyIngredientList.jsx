import './MyIngredientList.css';

export function MyIngredientList(props) {
    const { ingredients = [] } = props;

    return (
        <ul className="ingredients-list">
            {ingredients.map((ingredient, index) => (
                <li key={index} className="ingredient-item">
                    <span className="fw-bold text-black fs-6">{ingredient.name}</span>
                    {ingredient.amount &&
                        <span className="ingredient-amount">{ingredient.amount}</span>
                    }
                </li>
            ))}
        </ul>
    );
}