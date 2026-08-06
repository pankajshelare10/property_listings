

function Agents () {
 const agentsData = [
   
 
    {id: 1, name: "Vikrant Sharma", role: "Senior Property Agent", phone:"+91 9876543210", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzoWp5mOOFqWCTNd69vTSh4TDcFThleFbAlGKFCHb21w&s=10" },

    {id: 2, name:"Priya Kohli", role: "Property Agent", phone:"+91 9876543210", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLoaThSis4K1iUTutMNojhgpC7nRC3NCv34CzK9mjhcg&s=10"},

    {id: 3, name:"Rahul Singh", role: "Property Agent", phone:"+91 123456789", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFvZ2ttuPO7LJBST8ABdrvqF-J1Kniq2SB5GWrgJ3rgA&s=10"}
 ];

 return (
    <section className="section" id="agents">
        <h2>Trusted Agents</h2>
    <div className="grid">
        {agentsData.map((agent => (
           <div key={agent.id} className="card">
                <img src={agent.img} alt={agent.name} />
                <h3>{agent.name}</h3>
                <p>{agent.role}</p>
                <p>{agent.phone}</p>

           </div>
        )))}
    </div>
    </section>
 )
}

export default Agents;