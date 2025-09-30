import React from "react";

const NewsItem = (props) => {
  let { title, description, imageUrl, newsUrl, author, date, source } = props;
  return (
    <div className="my-3">
      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            position: "absolute",
            right: "0",
          }}
        >
          {/* Badge : for the author in the news item.
              zIndex- so that badge can't be overlapped.*/}
          <span className="badge rounded-pill bg-danger"> {source} </span>
        </div>
        <img src={!imageUrl ? "https://st.ilfattoquotidiano.it/wp-content/uploads/2020/12/02/auto-elettriche.jpg" : imageUrl} className="card-img-top"alt="..."/>
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <p className="card-text">
            <small className="text-body-secondary">
              By {!author ? "Unknown" : author} On{" "}
              {new Date(date).toGMTString()}
            </small>
          </p>
          <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-dark">Read More</a>
        </div>
      </div>
    </div>
  );
}

export default NewsItem;
