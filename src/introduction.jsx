import './introduction.css'
import pfp from './assets/myPFP.jpg'
import github from './assets/github.png'
function Introduction(){
    return(
        <>
            <div className='introduction' id='aboutme'>
                <div>
                    <h1>HI! I'm <br></br> <span style={{fontSize:'100px',color:'rgb(145, 85, 250)'}}>Aron <br></br>Jestoni < br></br>Mendoza</span></h1>
                    <p id='intro1'>Front-End Developer,Game Developer</p>
                    <p id='intro1'>Bachelor of Science in Information Technology <br></br>student in Western Institute of Technology</p>
                    <div className='introButtons' style={{display:'flex',gap:'20px'}}>
                        <a id='button1'>Lets have a talk</a>
                        <a id='button2'>My Github <img src={github} style={{width:'15px'}}></img></a>
                    </div>
                </div>
                <div className='profilepic'>
                    <img src={pfp} id='pfp'></img>
                </div>
            </div>
        </>
    )
}

export default Introduction 
