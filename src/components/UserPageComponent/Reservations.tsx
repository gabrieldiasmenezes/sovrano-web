import { userPage } from "@/data/userPage";
import styles from "@/styles/textFont.module.css";

export default function Reservations({language}:LanguageProps){
    return(
        <div className="space-y-8">
            <h2 className={`${styles.PlayfairDisplay} text-primary text-2xl mb-6 font-light`}>
                {userPage[language].reservations}
            </h2>


            <div className="grid gap-6 mt-8">
                <div className="backdrop-blur-sm rounded-lg p-8 text-center">
                <p className={`${styles.MontserratLight} text-primary/50 text-sm`}>
                    {userPage[language].notFoundReservation}
                </p>
                </div>
            </div>
        </div>
    )
}