import {properties} from '../data/properties'

function PropertyListings () {

    return (

        <section id='listings' className='section'>
            <h2>Featured Properties</h2>
            <div className='property-grid'>

                {properties.map(prop => (
                    <div key={prop.id} className="property-card">
                        <img src={prop.image}  />
                        <h3>{prop.title}</h3>
                        <p><b>{prop.price}</b></p>
                        <p>{prop.location}</p>
                        <p>{prop.beds} Beds | {prop.baths} Baths</p>

                        <button className='btn'> View Details</button>
                    </div>

                ))}
            </div>
        </section>
    )
}

export default PropertyListings;