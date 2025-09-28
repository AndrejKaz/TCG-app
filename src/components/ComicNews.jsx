import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/ComicNews.css";

function ComicNews() {
    // Empty news state
    const [comicNews, setComicNews] = useState([]);
    // When false use loading
    const [loading, setLoading] = useState(false);

    async function getComicNews() {
        setLoading(true);
        try {
            const newsData = await axios.get(
                "https://newsapi.org/v2/everything?q=manga%20OR%20comics%20OR%20anime%20OR%20graphic%20novels&apiKey=b738ed2669c54125aae96fba7c1107d5&pageSize=10"
            );
            setComicNews(newsData.data.articles); // ✅ correct state update
        } catch (err) {
            console.error("cant fetch data", err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getComicNews();
    }, []);

    return (
        <div id="NewsCont2">
            <h1 id="ComicTit">Latest in the comic/manga world</h1>

            <div id="ComicNewsCont">
                {loading ? (
                    <p>Loading news...</p>
                ) : (
                    comicNews.map((article, index) => ( // ✅ fixed mapping
                        <div key={index} className="ComicNews">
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

export default ComicNews;
