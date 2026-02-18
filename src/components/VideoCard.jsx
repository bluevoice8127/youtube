import {useNavigate} from 'react-router-dom';
function VideoCard({video}){
    const navigate = useNavigate();
    return(
        <div 
        onClick={() => navigate(`/watch/${video.id}`)}
        style={{ width: "300px" }}>
            
            <img src={video.thumbnail} 
            alt={video.title} />
            <h3>{video.title}</h3>
            <p>{video.channel}</p>
        </div>
    )
}

export default VideoCard;