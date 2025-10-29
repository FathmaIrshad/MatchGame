import './index.css'

const ImageGame = props => {
  const {eachImg, checkMatch} = props
  const {id, imageUrl, thumbnailUrl, category} = eachImg
  const checkifMatched = () => {
    checkMatch(imageUrl)
  }
  return (
    <div className="thumbnail-images">
      <li>
        <button type="button">
          <img
            src={thumbnailUrl}
            height="130px"
            width="130px"
            onClick={checkifMatched}
            alt="thumbnail"
          />
        </button>
      </li>
    </div>
  )
}

export default ImageGame
