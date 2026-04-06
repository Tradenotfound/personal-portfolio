import './projects_experience.css'
import todos from './assets/awesometodo.png'
import gtps from './assets/gtps.jpg'
import arkila from './assets/arkila.jpg'
import samsung from './assets/samsung-add.png'
import github from './assets/github.png'
function Projects(){
    return(
        <>
            <h1 id='projectTitle'>Projects</h1>
            <div className='projects' >
                
                <div className='projectExamples' id='project'>
                    <div>
                        <img src={todos} id='logo'></img>
                        <h3 id='projectExampleHeader'>AwesomeTodos</h3>
                        <p>A simple Todo List app that helped me learn the basics of MERN stack.</p>
                        <div style={{display:'flex'}}>
                            <p style={{fontSize:'12px',color:'white',border:'1px solid rgb(145, 85, 250)',padding:'5px',borderRadius:'8px'}}>MERN</p>
                        </div>
                    </div>
                </div>
                <div className='projectExamples' id='project'>
                    <div>
                        <img src={gtps} id='logo'></img>
                        <h3 id='projectExampleHeader'>Growtopia Private Server</h3>
                        <p>A custom made server for an MMO game called GROWTOPIA meant to give users a completely different experience from the real game. it uses a custom API.</p>
                        <div style={{display:'flex'}}>
                            <p style={{fontSize:'12px',color:'white',border:'1px solid rgb(145, 85, 250)',padding:'5px',borderRadius:'8px'}}>LUA</p>
                        </div>
                    </div>
                    {/*BUTTONS FOR GITHUB */}
                        <div style={{display:'flex'}}>
                            <a href='https://github.com/Tradenotfound/gtps-scripts' target='_blank' style={{fontSize:'20px',color:'white',border:'1px solid rgb(145, 85, 250)',padding:'5px',borderRadius:'8px'}}><img src={github} style={{width:'20px'}}></img></a>
                        </div>
                </div>
                <div className='projectExamples' id='project'>
                    <div>
                        <img src={arkila} id='logo'></img>
                        <h3 id='projectExampleHeader'>Arkila</h3>
                        <p>A mobile application prototype for apartment management system with integrated chat support and payment tracker for clients.</p>
                        <div style={{display:'flex'}}>
                            <p style={{fontSize:'12px',color:'white',border:'1px solid rgb(145, 85, 250)',padding:'5px',borderRadius:'8px'}}>FIGMA</p>
                        </div>
                        
                    </div>
                </div>
                <div className='projectExamples' id='project'>
                    <div>
                        <img src={samsung} id='logo'></img>
                        <h3 id='projectExampleHeader'>Itpe-prefinal project</h3>
                        <p>A mobile application prototype for apartment management system with integrated chat support and payment tracker for clients.</p>
                        <div style={{display:'flex'}}>
                            <p style={{fontSize:'12px',color:'white',border:'1px solid rgb(145, 85, 250)',padding:'5px',borderRadius:'8px'}}>HTML & CSS</p>
                        </div>
                        {/*BUTTONS FOR GITHUB */}
                        <div style={{display:'flex'}}>
                            <a href='https://github.com/Tradenotfound/itpe1-prefinal' target='_blank' style={{fontSize:'20px',color:'white',border:'1px solid rgb(145, 85, 250)',padding:'5px',borderRadius:'8px'}}><img src={github} style={{width:'20px'}}></img></a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Projects