import React, { Component } from 'react'

export class Newsitems extends Component {

  render() {
    let { title, description, imgurl, newsurl, date, source } = this.props;

    return (
      <div>
        <div className="card" style={{ width: "18rem",margin:'auto' }}>
          <div style={{display:'flex',justifyContent:'end',position:'absolute',right:'0'}}>
          <span className="badge rounded-pill bg-danger" 
          style={{left:'90%',zIndex:'1'}}>{source}</span>
          </div>
          <img src={imgurl} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{title}....</h5>
            <p className="card-text">{description}....</p>
            <p className="card-text"><small className="text-body-secondary">on {new Date(date).toLocaleString()}</small></p>
            <a href={newsurl} target='_blank' rel="noreferrer" className="btn btn-sm btn-info">Read more</a>
          </div>
        </div>
      </div>
    )
  }
}

export default Newsitems
