import { useNavigate } from "react-router-dom"
import "./index.css"
export default function PGCard({ pg }) {
    const navigate = useNavigate()
    function handleClick() {
        navigate(`/pg/${pg.id}`)
    }
    return (
        <div className="pgcard" onClick={handleClick}>
            <img className="pgcard-image" src={pg.photos[0]} alt={pg.name} />
            <div className="pgcard-body">
                <h3>{pg.name}</h3>
                <p>{pg.area}</p>
                <p>{pg.rent}/month</p>
                <div className="pgcard-tags">
                    <span className={`pg-gender ${pg.gender}`}>
                        {pg.gender}
                    </span>
                    <span className="pgcard-food">
                        {pg.food?"Food Indcluded":"No Food"}
                    </span>
                    </div>

        </div>
        </div>
    )
}