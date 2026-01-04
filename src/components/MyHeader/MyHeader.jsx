import {MyText} from "../MyText/MyText.jsx";
import {MyTitle} from "../MyTitle/MyTitle.jsx";

export function MyHeader(props) {
    return (
        <div className={"content"}>
            <MyTitle title={props.title}/>
            <MyText text={props.text}/>
        </div>
    )
}
