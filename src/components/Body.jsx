import React from "react";
import '../styles/Body.css';
import Footer from "./Footer";
import tcgIcon from "../icons/cardGame.png";
import boardIcon from "../icons/boardGame.png";
import MapBody from "./MapBody";
import GameNews from "./GameNews";
import ComicNews from "./ComicNews";

function Body(){

    return(
        <>
            <p id="bodyTxt">
                Welcome to the ultimate destination for all things gaming, manga, and TCG! Our platform helps you explore local shops and communities dedicated to trading card games, board games, tabletop RPGs, manga, and everything nerdy in between.
            </p>
            
             <div id="bodyCont">
                    <h2 id="bodySubTxt">Our goals are!</h2>
                    <img src={tcgIcon} id="tcgIcon"/>
                    <img src={boardIcon} id="boardIcon"/>
                    <ul>
                        <li><strong className="sFont">Finding local shops for you</strong>: We will help you find nearby game stores, hobby shops, and cafés to buy, trade, and play.</li>
                        <li><strong className="sFont">Help you stay Connected</strong>: Keep you up with tournaments, meetups, and special gaming events in your area.</li>
                        <li><strong className="sFont">Help you explore Your Passions</strong>: From Magic and Yu-Gi-Oh! to D&D, Warhammer, and manga, we got you covered.</li>
                        <li><strong className="sFont">For Gamers, By Gamers</strong>: Built for fans who love the culture, community, and excitement of play.</li>
                    </ul>
            </div>
            <Footer/>
            <MapBody/>
            <GameNews/>
            <ComicNews/>
        </>
    );
}

export default Body;