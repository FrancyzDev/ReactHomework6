import {MyTitle} from "../MyTitle/MyTitle.jsx";

export function MyFooter(props) {
    return (
        <div className="content">
            <MyTitle title={props.title}/>
        </div>
    )
}
