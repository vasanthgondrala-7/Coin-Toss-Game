import {Component} from 'react'

import './index.css'

const HeadsUrl = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
const TailsUrl = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

class CoinToss extends Component {
  state = {headsCount: 0, tailsCount: 0, tossResult: HeadsUrl}

  OnClickCoin = () => {
    const {headsCount, tailsCount} = this.state
    const toss = Math.floor(Math.random() * 2)
    let tossResultImage = ''
    let leastCountOfHeads = headsCount
    let leastCountOfTails = tailsCount
    if (toss === 0) {
      tossResultImage = HeadsUrl
      leastCountOfHeads += 1
    } else {
      tossResultImage = TailsUrl
      leastCountOfTails += 1
    }
    this.setState({
      tossResult: tossResultImage,
      headsCount: leastCountOfHeads,
      tailsCount: leastCountOfTails,
    })
  }

  render() {
    const {headsCount, tailsCount, tossResult} = this.state
    const total = headsCount + tailsCount

    return (
      <div className="container">
        <div className="coin-con">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="caption">Heads (or) Tails</p>
          <img src={tossResult} alt="toss result" className="coin-image" />
          <button type="button" className="btn" onClick={this.OnClickCoin}>
            Toss Coin
          </button>
          <div className="result-con">
            <p className="result">Total: {total}</p>
            <p className="result">Heads: {headsCount}</p>
            <p className="result">Tails: {tailsCount}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
