import "./Carousel.css"
import {MyImage} from "../MyImage/MyImage.jsx";
import Carousel from "react-bootstrap/Carousel";
import {useState} from "react";

export function MyCarousel({ steps = [] }) {
    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex) => {
        setIndex(selectedIndex);
    };

    return (
        <Carousel activeIndex={index} onSelect={handleSelect}>
            {steps.map((step, index_step) => (
                <Carousel.Item key={index_step}>
                    <div className="simple-step">
                        <div className="flex align-items-center gap-2">
                            <div className="step-circle flex1">{index_step + 1}</div>
                            <p className="flex1 m-0 font-normal text-xl text-white">
                                {typeof step === 'string' ? step : step.text}
                            </p>
                        </div>
                        {step.imagePath && (
                            <div className="step-image-wrapper">
                                <MyImage imagePath={step.imagePath} />
                            </div>
                        )}
                    </div>
                </Carousel.Item>
            ))}
        </Carousel>
    );
}