import './about_me.css'

function AboutMe(){
    return(
        <>
            <div className='aboutme'>
                <h1 style={{color:'rgb(145, 85, 250)',fontSize:'20px'}}>ALL ABOUT ME</h1>
                <div className='infos'>
                    <ul>
                        <li><span id='infoColor'>name</span>:Aron Jestoni Mendoza</li>
                        <li><span id='infoColor'>age</span>:21</li>
                        <li><span id='infoColor'>birthday</span>:june 1 2004</li>
                    </ul>
                    <ul>
                        <li><span id='infoColor'>hobbies</span>:gaming,drawing,watching animes and kdrama,reading,programming</li>
                        <li><span id='infoColor'>address</span>:ingore la paz,IloIlo City</li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default AboutMe