// Write your code here
import './index.css'

const MatchCard = props => {
  const {matchCardDetails} = props
  const {competingTeam, competingTeamLogo, matchStatus, result} =
    matchCardDetails
  const status = matchStatus === 'Won' ? 'won' : 'lost'
  return (
    <li className="card-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-logo"
      />
      <p className="text">{competingTeam}</p>
      <p className="text">{result}</p>
      <p className={status}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
