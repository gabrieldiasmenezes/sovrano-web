
import styles from "@/styles/textFont.module.css";
import { userPage } from "@/data/userPage";


type TabType="reservations"|"userInfo"|"waitlist"
type NavBarProps=LanguageProps &{
    activate:TabType;
    setActivate: (tab:TabType)=>void;
}


export default function NavBar({language,activate,setActivate}:NavBarProps){
    const navBarItens=userPage[language].navBarItens;
    const navBarList:TabType[]=["reservations","userInfo","waitlist"];
    return(
            <div className="max-w-7xl mx-auto px-8 py-8">
                <div className="flex gap-6 mb-12 border-b border-white/10 pb-6">
                    {navBarList.map((tab)=>(
                        <button 
                          key={tab} 
                          onClick={()=>setActivate(tab)}
                          className={`${styles.MontserratLight} text-sm uppercase tracking-wider transition-all duration-300 pb-2 ${activate === tab ? "text-primary border-b-2 border-primary" : "text-primary/60 hover:text-primary"
                        }`}>
                            {navBarItens[tab]}

                        </button>
                    ))}
                </div>

            </div>
    )
}
