
type BackgroundProps = {
    image:string;
}

export default function Background({image}:BackgroundProps) {
    return (
        <>
            <div className="absolute top-0 left-0 w-full h-full bg-black/70 z-[-1]" />

            <img
                className="absolute top-0 left-0 w-full h-full object-cover z-[-2]"
                 src={image}
                alt="HeroHome"
            />
        
        </>

    )
};