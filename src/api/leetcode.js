// Fetches live LeetCode stats on the server, because the browser is blocked by CORS
const USERNAME = 'sahanirohan313'

const query = `
  query stats($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal { acSubmissionNum { difficulty count } }
    }
    userContestRanking(username: $username) {
      rating attendedContestsCount topPercentage badge { name }
    }
  }
`

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')
  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
      body: JSON.stringify({ query, variables: { username: USERNAME } }),
    })
    const { data } = await response.json()
    const user = data.matchedUser
    const contest = data.userContestRanking
    const count = (level) =>
      user.submitStatsGlobal.acSubmissionNum.find((s) => s.difficulty === level).count

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate')
    res.end(
      JSON.stringify({
        solved: count('All'),
        easy: count('Easy'),
        medium: count('Medium'),
        hard: count('Hard'),
        rating: Math.round(contest.rating),
        contests: contest.attendedContestsCount,
        top: contest.topPercentage,
        badge: contest.badge?.name ?? '',
      })
    )
  } catch {
    res.statusCode = 502
    res.end(JSON.stringify({ error: 'Could not reach LeetCode' }))
  }
}