import './contacts.css'
import mail from './assets/mail.svg'
import tel from './assets/number.svg'
import facebook from './assets/facebook.png'
import discord from './assets/discord.png'
function Contacts(){
    return(
        <>
            <div className='contacts' id='contacts'>
                <div>
                    <strong>CONTACTS</strong>
                    <a href="mailto:aronmendoza200401@gmail.com" style={{textDecoration:'none',color:'gray'}}><p><img src={mail} style={{marginRight:'5px'}}></img>aronjestonimendoza200401@gmail.com</p></a>
                    <a href="tel:@+639668597641" style={{textDecoration:'none',color:'gray'}}><p><img src={tel} style={{marginRight:'5px'}}></img>+639668597641</p></a>
                </div>
                <div>
                    <strong>SOCIALS</strong>
                    <a style={{textDecoration:'none',color:'gray'}}><p><img src={facebook} style={{marginRight:'5px'}}></img>Aron Mendoza</p></a>
                    <a style={{textDecoration:'none',color:'gray'}}><p><img src={discord} style={{marginRight:'5px'}}></img>knox</p></a>
                </div>
            </div>
        </>
    )
}

export default Contacts