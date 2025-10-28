// Write your code here
import {Component} from 'react'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import LatestMatch from '../LatestMatch'

import MatchCard from '../MatchCard'

import './index.css'

const gradientColorsList = [
  {color: 'rcb'},
  {color: 'kkr'},
  {color: 'kxp'},
  {color: 'csk'},
  {color: 'rr'},
  {color: 'mi'},
  {color: 'sh'},
  {color: 'dc'},
]

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    isLoading: true,
    gradientColor: '',
    latestMatchDetails: {},
    matchCardList: [],
  }

  componentDidMount() {
    this.getMatchesDetails()
  }

  getMatchesDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const includedColor = gradientColorsList.filter(
      each => each.color === id.toLocaleLowerCase(),
    )
    const colorName = includedColor[0].color
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const {team_banner_url, latest_match_details, recent_matches} = data
    const updatedMatchDetails = {
      id: latest_match_details.id,
      competingTeam: latest_match_details.competing_team,
      competingTeamLogo: latest_match_details.competing_team_logo,
      date: latest_match_details.date,
      firstInnings: latest_match_details.first_innings,
      manOfTheMatch: latest_match_details.man_of_the_match,
      matchStatus: latest_match_details.match_status,
      result: latest_match_details.result,
      secondInnings: latest_match_details.second_innings,
      umpires: latest_match_details.umpires,
      venue: latest_match_details.venue,
    }
    const updatedMatchCard = recent_matches.map(eachCard => ({
      id: eachCard.id,
      competingTeam: eachCard.competing_team,
      competingTeamLogo: eachCard.competing_team_logo,
      date: eachCard.date,
      firstInnings: eachCard.first_innings,
      manOfTheMatch: eachCard.man_of_the_match,
      matchStatus: eachCard.match_status,
      result: eachCard.result,
      secondInnings: eachCard.second_innings,
      umpires: eachCard.umpires,
      venue: eachCard.venue,
    }))
    const teamBanner = team_banner_url
    this.setState({
      teamBannerUrl: teamBanner,
      isLoading: false,
      gradientColor: colorName,
      latestMatchDetails: updatedMatchDetails,
      matchCardList: updatedMatchCard,
    })
  }

  render() {
    const {
      teamBannerUrl,
      isLoading,
      gradientColor,
      latestMatchDetails,
      matchCardList,
    } = this.state
    return (
      <div className={`team-matches-container ${gradientColor}`}>
        {isLoading ? (
          <div testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="banner-container">
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner-image"
            />
            <p className="match-details">Latest Matches</p>
            <LatestMatch latestMatchDetails={latestMatchDetails} />
            <ul className="match-card-container">
              {matchCardList.map(cards => (
                <MatchCard key={cards.id} matchCardDetails={cards} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
