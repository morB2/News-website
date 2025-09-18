import newsData from "../data";
import NewsCard from "./NewsCard";
import Sidebar from "./SideBar";

const Main = () => (
  <body>
    <div class="main-content"><Sidebar />
        <div class="container">
            <main class="news-section">
                <h2>Latest News</h2>
                <div class="news-grid" id="newsContainer">
            {newsData.map((news) => (
              <NewsCard
                key={news.id}
                title={news.title}
                summary={news.summary}
                image={news.image}
                category={news.category}
                time={news.time}
                views={news.views}
                comments={news.comments}
              />
            ))}
          </div>
            </main>
        </div>

        
    </div>
  </body>
);

export default Main;
