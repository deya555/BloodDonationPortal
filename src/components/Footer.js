import React from "react";
import { Link } from "react-router-dom";


const Footer = () => {
    return (
        <div className="row" style={{ marginTop: '5px', marginBottom: '20px' }}>
    <div className="col-sm-4">
        <div className="text-center">
            <h2>
                Usefull Links
            </h2>
        </div>
        <div className="text-center">
            <ul className="usefull-link">
                <li><Link to={'/'}>Link-1</Link></li>
                <li><Link to={'/'}>Link-2</Link></li>
                <li><Link to={'/'}>Link-3</Link></li>
                <li><Link to={'/'}>Link-4</Link></li>
                <li><Link to={'/'}>Link-5</Link></li>
                <li><Link to={'/'}>Link-6</Link></li>
            </ul>
        </div>
    </div>

    <div className="col-sm-4">
        <div className="text-center" style={{ marginTop: '30px' }}>
            <p>
                <strong style={{ color: 'red' }}>Address:</strong> House #24, Amberkhana Road, Sylhet 3100, Bangladesh
            </p>

            <p>
                <strong style={{ color: 'red' }}>Email:</strong> contact@redstream.org
            </p>

            <p>
                <strong style={{ color: 'red' }}>Phone:</strong> +880 1712-345678
            </p>

            <p>
                <strong  style={{ color: 'red' }}>Emergency Hotline:</strong> +880 1912-345678
            </p>
        </div>
    </div>
</div>
    )


}

export default Footer;