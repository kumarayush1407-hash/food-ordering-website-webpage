
import { LOGO_URL } from "../utils/constants";
const Header = () => {
    return (
        <div className="header">
            <div className="Logo-container">
            <img className="logo"
             src={LOGO_URL}
             />
            
            </div>
            <div className="Navigation "> 
                <ul>
                    <li> HOME</li>
                    <li>ABOUT US</li>
                    <li> CONTACT US</li>
                    <li>CART</li>
                </ul>

            </div>
        </div>
    )
}
export default Header;