import React, { useCallback, useState } from "react";

import Navbar from "./components/Navbar";
import RecipeDetailView from "./components/RecipeDetailView";
import RecipeCard from "./components/RecipeCard";
import RecipeSlider from "./components/RecipeSlider";
import CategorySelection from "./components/CategorySelection";
import Cuisine from "./components/Cuisine";
import HomeView from "./components/HomeView";
import SearchView from "./components/SearchView";
import TrendingRecipe from "./components/TrendingRecipe";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const API_URL="https://www.themealdb.com/api/json/v1/1/"

const App = () => {
  const [searchResult, setSearchResult] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)


  const filterRecipe = useCallback ( async (query,filterType) => {
    setSearchResult([]);
    setSearchLoading(true);

    try {
        
        const res = await fetch(`${API_URL}filter.php?${filterType}=${query}`);
        if (!res.ok) {
          throw new Error(`Error : ${res.status}`)
        }
        const result = await res.json();
        setSearchResult(result?.meals || [])
      } catch (error) {
        console.log(error);
        
      } finally {
        setSearchLoading(false)
      }

  } , [])


  // filter by category
const filterByCategory = useCallback ((cat) => {
  filterRecipe(cat , 'c')
} , [filterRecipe])

  // filter by area

  const filterByArea = useCallback((location) => {
    filterRecipe(location , 'a')
  } , [filterRecipe])

  const searchHnadle = useCallback ( async (query) => {
    setSearchResult([]);
    setSearchLoading(true);

    try {
        
        const res = await fetch(`${API_URL}search.php?s=${query}`);
        if (!res.ok) {
          throw new Error(`Error : ${res.status}`)
        }
        const result = await res.json();
        setSearchResult(result?.meals || [])
      } catch (error) {
        console.log(error);
        
      } finally {
        setSearchLoading(false)
      }

  } , [])
  return (
    <>
      <Router>
        <div className="min-h-screen bg-gray-950 font-sans text-gray-100">
          <Navbar searchHnadle = {searchHnadle} />
          <Cuisine  filterByArea = {filterByArea}/>
          <Routes>
            <Route path="/" element= {<HomeView filterByCategory ={filterByCategory} />} />
            <Route path='/recipe/:id' element ={<RecipeDetailView />} />
            <Route path='/search/:query' element={<SearchView meals = {searchResult} loading ={searchLoading} />}/>
          </Routes>
        </div>
      </Router>
    </>
  );
};

export default App;
