import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/GameNews.css";

function GameNews() {
    const [newsData, setNewsData] = useState([]);
    const [loading, setLoading] = useState(false);

    async function getGameNews() {
        setLoading(true);
        try {
            const newsData = await axios.get(
            "https://newsapi.org/v2/everything?q=video%20games%20OR%20gaming%20OR%20pc%20games%20OR%20console%20games&apiKey=b738ed2669c54125aae96fba7c1107d5&pageSize=10"
        );
        setNewsData(newsData.data.articles);
        } catch (error) {
            console.error("Error fetching news:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getGameNews();
    }, []);

    return (
        <div id="NewsCont1">
            <h1 id="GameTit">Latest in the gaming world</h1>

            <div id="GameNewsCont">
                {loading ? (
                    <p>Loading news...</p>
                ) : (
                    newsData.map((article, index) => (
                        <div key={index} className="GameNews">
                            {article.urlToImage && (
                                <img 
                                    src={article.urlToImage} 
                                    alt={article.title}
                                    className="news-image"
                                />
                            )}
                            <h3 className="news-title">{article.title}</h3>
                            <p className="news-description">
                                {article.description}
                            </p>
                            <div className="news-footer">
                                <span className="news-source">{article.source.name}</span>
                                <span className="news-date">
                                    {new Date(article.publishedAt).toLocaleDateString()}
                                </span>
                            </div>
                            <a 
                                href={article.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="read-more"
                            >
                                Read more
                            </a>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default GameNews;