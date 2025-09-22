import { useSelector, useDispatch } from 'react-redux';
import { type RootState, type AppDispatch } from '../../app/store';
import { deleteRecipe } from './recipeSlice';
import { type Recipe } from './RecipeTypes';

type Props = { onEdit: (r: Recipe) => void };

export default function RecipeList({ onEdit }: Props) {
  const recipes = useSelector((s: RootState) => s.recipes.recipes);
  const dispatch = useDispatch<AppDispatch>();

  if (!recipes.length) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No recipes yet</h3>
          <p className="text-gray-500">Get started by adding your first recipe to your collection!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {recipes.map((r) => (
        <div key={r.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group">
          {r.image ? (
            <div className="relative h-48 overflow-hidden">
              <img src={r.image} alt={r.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute top-3 right-3">
                <span className="bg-black/70 text-white px-2 py-1 rounded-full text-xs font-medium">{r.category || 'Uncategorized'}</span>
              </div>
            </div>
          ) : (
            <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <div className="absolute top-3 right-3">
                <span className="bg-black/70 text-white px-2 py-1 rounded-full text-xs font-medium">{r.category || 'Uncategorized'}</span>
              </div>
            </div>
          )}

          <div className="p-4 space-y-3">
            <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{r.name}</h3>

            <div className="space-y-2">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Ingredients</p>
                <p className="text-sm text-gray-600 line-clamp-2">{r.ingredients}</p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Instructions</p>
                <p className="text-sm text-gray-700 line-clamp-3">{r.instructions}</p>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => onEdit(r)}
                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-2 rounded-lg font-medium hover:from-amber-600 hover:to-orange-600 transition-all duration-200 text-sm flex items-center justify-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                Edit
              </button>
              <button
                onClick={() => dispatch(deleteRecipe(r.id))}
                className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-2 rounded-lg font-medium hover:from-red-600 hover:to-pink-600 transition-all duration-200 text-sm flex items-center justify-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
