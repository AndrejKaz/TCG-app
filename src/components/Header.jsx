import React from "react";
import "../styles/Header.css"
import arcadeIcon from "../icons/arcade.png"

function Header(){
    return(
        <>
            <div id="supportCont">
            <p id="contact">Contact information:</p>
                <ul id="contacts">
                <li>E-mail: gamedrop@gmail.com</li>
                <li>Telephone number: 061-231-432</li>
                </ul>
            </div>

            <title>Game Drop</title>
            <div id="headCont">
                <header id="head">Game Drop</header>
                <img src={arcadeIcon} id="arcIcon1"/>
                <img src={arcadeIcon} id="arcIcon2"/>
                <h1 id="headTxt">The place for all types of games, comics and whole lotta fun</h1>
            </div>
        </>
    );
}

export default Header;