import {useParams} from "react-router-dom";

export default function WatchPage(){
    const {id} = useParams();
    return(
        <div className="p-4 flex justify-center">
            <div className="w-full max-w-4xl aspect-video bg-black rounded=lg">
                <iframe
                 width="100%" 
                 height="564" 
                 src={`https://www.youtube.com/embed/${id}?autoplay=1`}
                  title="YouTube video player" 
                  frameborder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen>
                    
                  </iframe>
            </div>
            <h1>Watch Page</h1>
            <p>Video ID: {id}</p>
        </div>
    )
}

