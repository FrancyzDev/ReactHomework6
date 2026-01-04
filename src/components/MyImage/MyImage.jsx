import "./MyImage.css"

export function MyImage(props) {
    return <img className="image" src={props.imagePath}/>;
}