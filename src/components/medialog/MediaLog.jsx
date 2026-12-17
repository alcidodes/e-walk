import Nav from '../nav/Nav'
// import iTunesData from '../../data/iTunesData'

const MediaLog = () => {
  return (
    <div>
      <aside>
        <Nav />
        <h1>Welcome to the media log</h1>
        <p>it's getting a rework! come back later</p>
      </aside>
      <main id="content">
        {/* <TunesStats /> */}
      </main>
    </div>
  )
}

// const TunesStats = () => {
//   let albums = []
//   iTunesData.map(i => {
//     const plays = parseInt(i.plays)
//     const time = timeToDuration(i.time) * plays
//     const albumID = albums.findIndex(a => a.album == i.album)
//     if (albumID < 0) {
//       albums.push({ album: i.album, time: time, plays: plays })
//     } else {
//       albums[albumID].time += time
//       albums[albumID].plays += plays
//     }
//   })

//   albums.sort((a, b) => b.time - a.time)

//   // console.log(albums)

//   return (
//     <table>
//       <tbody>
//         {albums.map(a => 
//           <tr>
//             <td>{a.album}</td>
//             <td>{(a.time / 60).toFixed(1)} minutes</td>
//             <td>{a.plays} track plays</td>
//           </tr>)}
//       </tbody>
//     </table>
//   )
// }

// const timeToDuration = (time) => {
//   const splitTime = time.split(":")
//   return parseInt(splitTime[0]) * 60 + parseInt(splitTime[1])
// }

export default MediaLog
