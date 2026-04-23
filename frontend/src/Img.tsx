type prop = {
    x: string;
}

export const Img = ({x}: prop) => {
    return (
        <div>
            <img src={x} alt="Some Image" className="img"/>
        </div>
    )
}