import './skills.css'
import mern from './assets/mern.png'
import godot from './assets/godot.png'
import lua from './assets/lua.png'
import cloud from './assets/cloud.png'
function Skills(){
    return(
        <>
            <h1 id='skillTitle'>Skills & Mastery</h1>
            <div className='skills' >
                
                <div className='skillExamples' id='skill'>
                    <div>
                        <img src={mern} id='logo'></img>
                        <h3 id='skillExampleHeader'>MERN STACK</h3>
                        <p>mastery:60%🟠</p>
                        <p>description:The MERN stack is a popular set of technologies used to build full-stack web applications using JavaScript from front to back. i've learned this skill from one of my subject and through online courses.</p>
                    </div>
                </div>
                <div className='skillExamples' id='skill'>
                    <div>
                        <img src={godot} id='logo'></img>
                        <h3 id='skillExampleHeader'>GODOT engine</h3>
                        <p>mastery:50%🟠</p>
                        <p>description:An open-source game engine used for developing 2D and 3D games. I use Godot to build interactive projects, implement gameplay mechanics, and design systems using GDScript and its node-based architecture i leaned this by my own through online courses and tutorials.</p>
                    </div>
                </div>
                <div className='skillExamples' id='skill'>
                    <div>
                        <img src={lua} id='logo'></img>
                        <h3 id='skillExampleHeader'>LUA</h3>
                        <p>mastery:90%🟢</p>
                        <p>description:A lightweight and fast scripting language commonly used for game development and embedded systems. I use Lua for creating game logic, handling events, and building efficient scripts due to its simplicity and performance.i used this on game scripting and general task automations. and modifying games.</p>
                    </div>
                </div>
                <div className='skillExamples' id='skill'>
                    <div>
                        <img src={cloud} id='logo'></img>
                        <h3 id='skillExampleHeader'>Cloud Computing</h3>
                        <p>mastery:80%🟢</p>
                        <p>description:Focused on using cloud-based desktops like VPS and VDS to run, manage, and deploy applications remotely with reliable performance and scalability.i use VPS on my custom made game server like Minecraft and Growtopia.</p>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Skills