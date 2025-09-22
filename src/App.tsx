import { useState } from 'react';
import RecipeForm from './features/recipes/RecipeForm';
import RecipeList from './features/recipes/RecipeList';
import { type Recipe } from './features/recipes/RecipeTypes';

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<Recipe | undefined>();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">Recipe Book</h1>
          <p className="text-gray-600 text-lg">Your personal collection of delicious recipes</p>
        </div>

        {showForm ? (
          <div className="max-w-2xl mx-auto">
            <RecipeForm
              editData={editData}
              onClose={() => {
                setShowForm(false);
                setEditData(undefined);
              }}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white rounded-xl shadow-sm p-4">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800">My Recipes</h2>
                <p className="text-gray-600">Manage your culinary creations</p>
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Recipe
              </button>
            </div>
            <RecipeList
              onEdit={(r) => {
                setEditData(r);
                setShowForm(true);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
