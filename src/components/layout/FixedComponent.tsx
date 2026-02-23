import Background from "./Background";
import ChangeLanguage from "./ChangeLanguage";
import Hero from "./Hero";
import NavBar from "./NavBar/NavBar";


type FixedComponentProps={
    language:Language;
    title:string;
    subtitle:string;
    image:string
}
export default function FixedComponent({language,title,subtitle,image}:FixedComponentProps){
    return(
        <>
            <div className="fixed top-0 left-0 w-full z-50">
                <ChangeLanguage />
                <NavBar language={language} />
            </div>
        
            <section className="relative w-full min-h-screen pt-[70px]" data-theme="dark">
                <Hero language={language} title={title} subtitle={subtitle} />
                <Background image={image} />
            </section>
        
        </>
    )
}