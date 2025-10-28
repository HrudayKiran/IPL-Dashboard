// Write your code here
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    competingTeam,
    competingTeamLogo,
    date,
    firstInnings,
    manOfTheMatch,
    result,
    secondInnings,
    umpires,
    venue,
  } = latestMatchDetails
  return (
    <div className="latest-match-container">
      <div className="details-container">
        <p className="team-Name">{competingTeam}</p>
        <p className="text">{date}</p>
        <p className="text">{venue}</p>
        <p className="text">{result}</p>
      </div>
      <div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="competing-team-logo"
        />
      </div>
      <div className="innings-container">
        <p className="text">First Innings</p>
        <p className="text">{firstInnings}</p>
        <p className="text">Second Innings</p>
        <p className="text">{secondInnings}</p>
        <p className="text">Man Of The Match</p>
        <p className="text">{manOfTheMatch}</p>
        <p className="text">Umpires</p>
        <p className="text">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
