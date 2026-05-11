import React from "react";
import Article from "./Article";

function ArticleList(props) {
  return (
    <section>
      <h2>Articles</h2>

      {props.articles.map((article) => (
        <Article
          key={article.id}
          title={article.title}
          content={article.content}
        />
      ))}
    </section>
  );
}

export default ArticleList;