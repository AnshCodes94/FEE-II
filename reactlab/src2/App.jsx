import axios from "axios";
import { useEffect, useRef, useState } from "react";
const style = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(225px, 1fr))",
    gap: "1rem",
}

export function App() {
    const [title, setTitle] = useState("");
    const [movies, setMovies] = useState([]);

    //debouncing 
    const [debouncedTitle, setDebouncedTitle] = useState("");
    
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setDebouncedTitle(title);
        },900);

        return () => clearTimeout(timeoutId);
    }, [title]);
    const filteredMovies = movies.filter((movie)=>
     movie.title?.toLowerCase().includes(debouncedTitle.trim().toLowerCase()),
    );

    //pagination and infinite scroll
    const [page,setPage] = useState(1);
    const [hasMore,setHasMore] = useState(true);
    const [loading,setLoading] = useState(false);
    const [loadError,setLoadError] = useState(false);
    const endRef = useRef(null);
    const loadingRef = useRef(false);

    useEffect(() =>{
        const loadMovies = async () => {
            loadingRef.current = true;
            setLoading(true);
            setLoadError(false);
            
            try{
                const apiKey = import.meta.env.VITE_TMDB_API_KEY;
                if(!apiKey) throw new Error("Missing VITE_TMDB_API_KEY");

                const res = await axios.get(
                    "https://api.themoviedb.org/3/discover/movie",
                    {params:{api_key: apiKey, page}},
                );
                
                const results = res.data.results || [];
                setMovies((current) =>
                page === 1 ? results: [...current,...results],
            );
            setHasMore(page < res.data.total_pages);
            } catch(err){
                console.error(err);
                setLoadError(true);
            } finally{
                loadingRef.current = false;
                setLoading(false);
            }
        };
        loadMovies();
    }, [page]);

    useEffect(() => {
        if(!endRef.current || !hasMore || loading || loadError) return ;

        const observer = new IntersectionObserver(([entry]) =>{
            if(entry.isIntersecting && !loadingRef.current){
                loadingRef.current = true;
                setPage((current) => current +1);
            }
        });

        observer.observe(endRef.current);
        return () => observer.disconnect();
    },[hasMore,loading,loadError]);

    return (
        <div className="hf bg71">
            <div className="bh5 p2 fxc jsb bg50">
                <h3> Movies App</h3>
                <input
                    type="text"
                    name="title"
                    placeholder="Search movies..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w15"
                />
                <button>Logout</button>
            </div>

            <main className="p2 mt2" style={style}>
                {filteredMovies.map((data) => data.poster_path ? (
                    <div key={data.id} >
                        <img
                            src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                            alt={data.title || "Movie poster"}
                            className = "br2"
                            style={{ width: "100%" }}
                        />
                    </div>
                ) : null)}
            </main>
            <div ref={endRef} aria-hidden="true" style={{ height: "1px"}}/>
        </div>
    );
}