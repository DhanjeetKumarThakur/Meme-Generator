import { getAllMemes } from "../api/meme";
import MemeCard from "../components/Card";
import {useState, useEffect} from 'react'


const HomePage = () => {
    
    const [data, setData] = useState([]);
    useEffect(()=>{
        getAllMemes().then((memes) => setData(memes.data.memes));
    }, [])

    return (
        <div className="row row-cols-2 row-cols-lg-4 g-2 g-lg-3 p-1">
        {
            data.map((el) => (<MemeCard img={el.url} title={el.name} key={el.id} />))
        }
        </div>
    );   
};

export default HomePage;