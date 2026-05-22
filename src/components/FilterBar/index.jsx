import './index.css'
import { useApp } from "../../Context/AppContext"
export default function FilterBar() {
    const { filters, setFilters } = useApp()
    function handleChange(e) {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        })
    }
    return (
        <div className="filterbar">
            <select name="area" value={filters.area} onChange={handleChange}>
                <option value="">All Areas</option>
                <option value="Madhapur">Madhapur</option>
                <option value="Gachibowli">Gachibowli</option>
                <option value="Hitech City">Hitech City</option>
                <optioin value="Kukatpally">Kukatpally</optioin>
            </select>
            <select name="gender" value={filters.gender} onChange={handleChange}>
                <option value="">All Genders</option>
                <option value="boys">Boys</option>
                <option value="girls">Girls</option>
                <option value="any">Any</option>
            </select>
            <select name="maxRent" value={filters.maxRent} onChange={handleChange}>
                <option value="">Any Rent</option>
                <option value="5000">Under ₹5000</option>
                <option value="7000">Under ₹7000</option>
                <option value="10000">Under ₹10000</option>
            </select>
        </div>
    )
}