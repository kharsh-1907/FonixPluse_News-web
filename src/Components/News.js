'use client'

import React, { Component } from 'react'
import Newsitems from './Newsitems'
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";
// import BorderExample from './spinner';


export class News extends Component {

  static defaultProps = {
    pagesize: 8,
    category: 'sports'
  }
  static propTypes = {
    pagesize: PropTypes.number,
    category: PropTypes.string
  }
  capitalizeFirstLetter = (val) => {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
  }

  constructor(props) {
    super(props)
    console.log("This is constructor.")
    this.state = {
      articles: [],
      loading: false,
      totalresult: 0,
      page: 1
    }
    document.title = `${this.capitalizeFirstLetter(this.props.category)}-FonixPluse`

  }

  async componentDidMount() {
    // console.log("cdm")

    let url = `https://newsapi.org/v2/everything?q=${this.props.category}&apiKey=${process.env.REACT_APP_NEWS_API_KEY}&page=${this.state.page}&pageSize=${this.props.pagesize}`
    let data = await fetch(url);
    let parsedData = await data.json()

    // console.log(parsedData)
    this.setState({
      articles: parsedData.articles,
      totalresult: parsedData.totalResults,

    })
  }

  /*
    handelprevpg = async () => {
      console.log("Prev page")
      let url = `https://newsapi.org/v2/everything?q=${this.props.category}&apiKey=${process.env.REACT_APP_NEWS_API_KEY}&page=${this.state.page - 1 }&pageSize=${this.props.pagesize}`
      let data = await fetch(url);
      let parsedData = await data.json()
  
      this.setState({
        page: this.state.page - 1,
        articles: parsedData.articles,
        totalresult: parsedData.totalResults
  
      })
      //   window.scrollTo({
      //   top: 0,
      //   behavior: "smooth"
      // });
  
    }
    handelnextpg = async () => {
      console.log("next page")
      // https://newsapi.org/v2/top-headlines?q=${this.props.category}&apiKey==${process.env.REACT_APP_NEWS_API_KEY}&page=${this.state.page + 1}&pageSize=${this.props.pagesize}
      // https://newsapi.org/v2/everything?q=${this.props.category}&apiKey==${process.env.REACT_APP_NEWS_API_KEY}&page=${this.state.page + 1}&pageSize=${this.props.pagesize}
      let url = `https://newsapi.org/v2/everything?q=${this.props.category}&apiKey=${process.env.REACT_APP_NEWS_API_KEY}&page=${this.state.page + 1}&pageSize=${this.props.pagesize}`
      let data = await fetch(url);
      let parsedData = await data.json()
  
      this.setState({
        page: this.state.page + 1,
        articles: parsedData.articles,
        totalresult: parsedData.totalResults
  
      })
      window.scrollTo(0, 0)
      // window.scrollTo({
      //   top: 0,
      //   behavior: "smooth"
      // });
    }
  */

  fetchMoreData = async () => {
    let url = `https://newsapi.org/v2/everything?q=${this.props.category}&apiKey=${process.env.REACT_APP_NEWS_API_KEY}&page=${this.state.page + 1}&pageSize=${this.props.pagesize}`
    let data = await fetch(url);
    let parsedData = await data.json()
    this.setState({
      articles: this.state.articles.concat(parsedData.articles),
      page: this.state.page + 1,
      totalresult: parsedData.totalResults
    })
  };
  render() {
    console.log("render")
    return (
      <div className='mt-5'>
        <h2 className='text-center p-3 m-auto'>Top {this.capitalizeFirstLetter(this.props.category)} Pluses</h2>
        <InfiniteScroll dataLength={this.state.articles.length} next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalresult} loader={<h4 className='text-center p-2'>Loading...</h4>} >
          <div className='container my-2 mb-3'>
            <div className='row my-4'>
              {this.state.articles.map((e) => {
                return <div className='col my-3 md-4' key={e.id}>
                  <Newsitems
                    title={e.title ? e.title.slice(0, 33) : ""}
                    description={e.description ? e.description.slice(0, 93) : ""}
                    imgurl={e.urlToImage ? e.urlToImage : "https://atiragrup.com/wp-content/uploads/2023/03/atira-image-photo-picture.jpg"}
                    newsurl={e.url ? e.url : ""}
                    date={e.publishedAt ? e.publishedAt : " no info available "}
                    source={e.source.name ? e.source.name : "FonixPluse"}
                  />
                </div>

              })}
            </div>
          </div>
        </InfiniteScroll>
        {/* <div className='container d-flex justify-content-between'>
            <button disabled={this.state.page <= 1} type="button" className="btn btn-dark" id="prevbtn" onClick={this.handelprevpg} > &larr; Previous</button>
            <button disabled={this.state.page >= Math.ceil(this.state.totalresult / this.props.pagesize)} type="button" className="btn btn-dark" id="nxtbtn" onClick={this.handelnextpg} >Next &rarr;</button>

          </div>
        </div> */}


      </div>
    )
  }
}

export default News;
