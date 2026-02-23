
type BackgroundProps = {
    image:string;
    position?:string;
}

export default function Background({image,position}:BackgroundProps) {
    const pos=position === undefined ? "absolute" : position;
    return (
        <>
            <div className={`${pos} top-0 left-0 w-full h-full bg-black/70 z-[-1]`} />

            <img
                className={`${pos} top-0 left-0 w-full h-full object-cover z-[-2]`}
                 src={image}
                alt="HeroHome"
            />
        
        </>

    )
};