import './navigation.css'
function Navigation(){
    return(
        <header>
            <h1 className='myName'>A<span style={{color: 'rgb(145, 85, 250)'}}>JM.</span></h1>
            <ul className='navs'>
                <li><a href='#aboutme'>About</a></li>
                <li><a href='#skillTitle'>Skills</a></li>
                <li><a href='#projectTitle'>Projects</a></li>
                <li><a href='#contacts'>Contacts</a></li>
            </ul>
        </header>
    )
}

export default Navigation