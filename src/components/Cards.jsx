
const UserDetails=[{
name:"sara",
city:"New york",
description:"Front-end Developer", 
skills:["UI/UX" ,"HTML","CSS"],
profile:true,
image:"./src/assets/img/img1.jpeg"
},
{
name:"robert",
city:"New york",
description:"Front-end Developer", 
skills:["UI/UX" ,"HTML","CSS"],
profile:false,
image:"./src/assets/img/img2.jpg"
},
{
name:"vils",
city:"New york",
description:"Front-end Developer", 
skills:["UI/UX" ,"HTML","CSS"],
profile:true,
image:"./src/assets/img/img3.jpeg"
},
]

function UserCards(props){
    return (
        <div  className='Card-Container'>
            <span className={props.profile?"status online":"status offline"}>{props.profile?"ONLINE":"OFFLINE"}</span>
            
            <img src={props.image} alt=""/>
            <h2>{props.name}</h2>
            <h3>{props.city}</h3>
            <p>{props.description}</p>
            <div className='buttons'>
                <button className='msg-btn'>Message</button>
                <button className='follow-btn'>Following</button>
            </div>
            <div className="skill">
                <h4>SKILLS</h4>
                <ul>
                    {props.skills.map((skill,index)=>(
                        <li key={index}>{skill}</li>
                    ))}
                </ul>
            </div>

        </div>
    )
}

export const Cards = () => {
  return (
    <>
{UserDetails.map((user,index)=>(
    <UserCards 
    key={index}
          name={user.name}
          city={user.city}
          description={user.description}
          skills={user.skills}
          profile={user.profile}
          image={user.image}
          />

))}

    </>
  )
}
