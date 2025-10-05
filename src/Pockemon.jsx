import { useState } from "react";
import { useEffect } from "react";
import { PockemonCards } from "./PockemonCards";

export const Pockemon = () => {
  const [pockemon, setPockemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const API = "https://pokeapi.co/api/v2/pokemon/?limit=44";
  const Pckemons = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      //   console.log(data);
      const pkData = data.results.map(async (curEle) => {
        const res = await fetch(curEle.url);
        const data = await res.json();
        // console.log(data);
        return data;
      });
      console.log(pkData);
      const detailedResponse = await Promise.all(pkData);
      setPockemon(detailedResponse);
      console.log(detailedResponse);

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      setError(error);
    }
  };
  useEffect(() => {
    Pckemons();
  }, []);
  if (loading)
    return (
      <div>
        <h1>Loading.....</h1>
      </div>
    );
  if (error)
    return (
      <div>
        <h1>Errro:{error.message}</h1>
      </div>
    );
  const searchData = pockemon.filter((curEle) =>
    curEle.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>
      <section className="container">
        <header>
          <h1>Let's Catch Pockemon</h1>
        </header>
        {/* pockemmon search */}
        <div className="pokemon-search">
          <input
            type="text"
            placeholder="search pokemon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <ul className="cards">
            {searchData.map((curEle) => {
              return <PockemonCards key={curEle.id} pockemonData={curEle} />;
            })}
          </ul>
        </div>
      </section>
    </>
  );
};
